import { posix as path } from 'node:path';
import { renderPost } from './XPost/XPost';
import { load } from 'cheerio';
import { getImage } from 'astro:assets';

const images = import.meta.glob<ImageMetadata>(
  '/src/content/**/*.{png,jpg,jpeg,svg,webp,avif,gif}',
  { import: 'default' },
);

const videos = import.meta.glob<string>('/src/content/**/*.{mp4,webm}', {
  query: '?url',
  import: 'default',
});

export async function renderArticle(html: string, filePath: string) {
  const directory = path.dirname('/' + filePath);

  async function asset<T>(
    files: Record<string, () => Promise<T>>,
    src: string,
  ) {
    const loadFile = files[path.join(directory, src)];
    if (!loadFile) throw new Error(filePath + ': missing media ' + src);

    return loadFile();
  }

  const $ = load(html, null, false);

  // A demo can have its own <nav class="toc">. Adding article links
  // inside it would change the HTML React expects when it hydrates.
  const islandContent = 'astro-island *';

  $('.sidenote')
    .not(islandContent)
    .each((_, element) => {
      const aside = $(element);

      // On mobile and in RSS we read the main text first, then the aside.
      const label = aside.children('.sidenote__aside').remove();
      aside.wrapInner('<div class="sidenote__body"></div>').append(label);
    });

  const toc = $('nav.toc').not(islandContent);

  // Each heading owns the list below it. For h1 → h3 → h2 the last two
  // headings are siblings under h1, even though their levels differ.
  const lists = [{ depth: 0, children: $('<ul>') }];
  if (toc.length)
    toc.append('<h1 class="toc__header">Contents</h1>', lists[0].children);

  $('[data-article-heading]')
    .not(islandContent)
    .removeAttr('data-article-heading')
    .each((_, heading) => {
      const h = $(heading),
        id = h.attr('id')!,
        depth = Number(heading.tagName.slice(1));

      if (toc.length) {
        while (lists.length > 1 && lists.at(-1)!.depth >= depth) lists.pop();

        const title = h.clone();
        title.find('a').each((_, link) => {
          $(link).replaceWith($(link).contents());
        });

        const item = $('<li>').append(
          $('<a>')
            .attr('href', '#' + id)
            .append(title.contents()),
        );
        lists.at(-1)!.children.append(item);

        const nested = $('<ul>').appendTo(item);
        lists.push({ depth, children: nested });
      }

      h.prepend(
        $('<a class="anchor" aria-label="Permalink">').attr('href', '#' + id),
      );
    });

  toc.find('ul:empty').remove();

  await Promise.all(
    $('figure[data-media]')
      .not(islandContent)
      .toArray()
      .map(async (element) => {
        const figure = $(element);
        const attr = (name: string) => figure.attr('data-' + name);
        const src = attr('src')!;
        const caption = figure.contents().remove();
        const inTweet = figure.parents('[data-tweet]').length > 0;

        if (!inTweet) figure.addClass('media-container');
        if (attr('border') !== undefined)
          figure.addClass('media-container_border');

        const maxWidth = attr('maxwidth');
        if (attr('media') === 'video') {
          const video = $(
            '<video controls muted playsinline preload="metadata">',
          );
          if (attr('width') && attr('height'))
            video.css('aspect-ratio', attr('width') + ' / ' + attr('height'));
          if (maxWidth) video.css('max-width', maxWidth + 'px');
          if (attr('alt')) video.attr('aria-label', attr('alt')!);

          const poster = attr('poster');
          if (poster)
            video.attr({
              poster: (await asset(images, poster)).src,
              preload: 'none',
            });

          const webm = attr('webm');
          for (const file of webm ? [webm, src] : [src]) {
            video.append(
              $('<source>').attr({
                type: file.endsWith('.webm') ? 'video/webm' : 'video/mp4',
                src: await asset(videos, file),
              }),
            );
          }

          figure.append(video);
        } else {
          const original = await asset(images, src);
          const img = $('<img loading="lazy" decoding="async">').attr({
            alt: attr('alt') ?? '',
            ...(attr('title') ? { title: attr('title')! } : {}),
            width: String(original.width),
            height: String(original.height),
            src: original.src,
          });

          const scrollHeight = Number(attr('scrollheight'));
          if (scrollHeight) {
            figure.addClass('media-container_scrollable');
            img.css({
              'min-height': scrollHeight + 'px',
              'min-width':
                (scrollHeight * original.width) / original.height + 'px',
            });
          }

          if (original.format !== 'svg' && original.format !== 'gif') {
            // A 900px article screenshot needs up to 1800px on a 2× screen.
            // X cards top out at 550px. Use half-width steps for both.
            const displayWidth = inTweet ? 550 : 900;
            const width = Math.min(original.width, displayWidth * 2);
            const widths = [displayWidth / 2, displayWidth, displayWidth * 1.5]
              .filter((w) => w < width)
              .concat(width);

            const optimized = await getImage({
              src: original,
              width,
              widths,
              format: 'webp',
              quality: 100,
            });

            img.attr({
              src: optimized.src,
              srcset: optimized.srcSet.attribute,
              sizes: scrollHeight
                ? Math.ceil((scrollHeight * original.width) / original.height) +
                  'px'
                : `auto, (max-width: ${displayWidth}px) 100vw, ${displayWidth}px`,
            });
          }

          if (maxWidth) img.css('max-width', maxWidth + 'px');
          figure.append(
            inTweet || attr('clickable') !== undefined
              ? $('<a target="_blank" rel="noopener noreferrer">')
                  .attr('href', original.src)
                  .append(img)
              : img,
          );
        }

        if (caption.length)
          figure.append(
            $('<figcaption class="media-container__caption">').append(caption),
          );

        for (const key of Object.keys(element.attribs))
          if (key.startsWith('data-')) figure.removeAttr(key);
      }),
  );

  // Render quoted posts before their parents.
  for (const node of $('[data-tweet]').not(islandContent).toArray().reverse()) {
    const tweet = $(node);
    tweet.replaceWith(
      renderPost({
        id: tweet.attr('data-tweet')!,
        handle: tweet.attr('data-author')!,
        date: tweet.attr('data-date')!,
        html: tweet.html()!,
        quoted: tweet.parents('[data-tweet]').length > 0,
      }),
    );
  }

  return $.html();
}

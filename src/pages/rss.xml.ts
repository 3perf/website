import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer as mdx } from '@astrojs/mdx/container-renderer';
import { getContainerRenderer as react } from '@astrojs/react/container-renderer';
import { getCollection, render } from 'astro:content';
import rss from '@astrojs/rss';
import { load } from 'cheerio';
import { site } from '../site/config';
import { resolveAuthor } from '../site/author';
import { renderArticle } from '../markdown/renderArticle';

export async function GET() {
  const container = await AstroContainer.create({
    renderers: await loadRenderers([mdx(), react()]),
  });

  const posts = (await getCollection('blog')).sort(
    (a, b) => +b.data.date.published - +a.data.date.published,
  );

  const items = await Promise.all(
    posts.map(async (post) => {
      const { Content } = await render(post);
      const data = post.data;
      const link = site.siteUrl + '/blog/' + post.id + '/';

      const html = await renderArticle(
        await container.renderToString(Content),
        post.filePath!,
      );

      const $ = load(html, null, false);
      $('a.anchor,script,style').remove();
      $('[srcset]').removeAttr('srcset').removeAttr('sizes');

      for (const key of ['src', 'href', 'poster'])
        $('[' + key + ']').each((_, node) => {
          $(node).attr(key, new URL($(node).attr(key)!, link).href);
        });

      // A reader may already know /blog/react-monitoring/ by its old
      // /blog/runtime-perf/ GUID. Treat it as an identifier across renames.
      const meta = load('', { xml: true });
      meta
        .root()
        .append(
          meta('<guid isPermaLink="false"/>').text(data.rssForceGuid || link),
          meta('<dc:creator/>').text(resolveAuthor(data.author).name),
        );

      if (data.socialImage)
        meta
          .root()
          .append(
            meta('<media:content medium="image"/>').attr(
              'url',
              new URL(data.socialImage.src, link).href,
            ),
          );

      return {
        title: data.title,
        description: data.rssDescription ?? data.description,
        pubDate: data.date.published,
        link,
        content: $.html(),
        customData: meta.xml(),
      };
    }),
  );

  return rss({
    site: site.siteUrl,
    title: site.title,
    description: site.description,
    items,
    xmlns: {
      dc: 'http://purl.org/dc/elements/1.1/',
      media: 'http://search.yahoo.com/mrss/',
    },
  });
}

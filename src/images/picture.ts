import { getImage } from 'astro:assets';

export async function picture(
  src: ImageMetadata,
  size: { width: number } | { height: number },
) {
  const fixed = 'height' in size;
  const width = fixed
    ? Math.round((src.width * size.height) / src.height)
    : size.width;
  const height = fixed
    ? size.height
    : Math.round((width * src.height) / src.width);

  const widths = [width, width * 2].filter((w) => w <= src.width);
  if (!widths.includes(src.width) && src.width < width * 2)
    widths.push(src.width);

  const result = await getImage({
    src,
    width,
    widths,
    format: 'webp',
    quality: 90,
  });

  return {
    src: result.src,
    srcSet: result.srcSet.attribute,
    width,
    height,
    fixed,
  };
}

export type Picture = Awaited<ReturnType<typeof picture>>;

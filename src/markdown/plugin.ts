import { defineMdastPlugin } from 'satteri';

export const articleMarkdown = defineMdastPlugin({
  name: '3perf-article',

  heading(node, ctx) {
    ctx.setField(node, 'data', { hProperties: { 'data-article-heading': '' } });
  },

  list(node, ctx) {
    ctx.setField(node, 'data', {
      hProperties: { className: node.spread ? 'list_spread' : 'list_compact' },
    });
  },

  containerDirective(node, ctx) {
    if (node.name === 'tweet') {
      const { id, author, date } = node.attributes ?? {};
      if (!id || !author || !date || Number.isNaN(Date.parse(date)))
        throw new Error('A tweet needs an ID, author and valid date');

      ctx.setField(node, 'data', {
        hName: 'div',
        hProperties: {
          'data-tweet': id,
          'data-author': author,
          'data-date': date,
        },
      });
      return;
    }

    if (node.name === 'note') {
      ctx.setField(node, 'data', {
        hName: 'blockquote',
        hProperties: { className: 'note' },
      });
      return;
    }

    if (node.name !== 'sidenote')
      throw new Error('Unknown block: ' + node.name);

    const [label] = node.children;
    if (!label?.data?.directiveLabel || label.type !== 'paragraph')
      throw new Error('Missing sidenote label');

    ctx.setField(node, 'data', {
      hName: 'div',
      hProperties: { className: 'sidenote' },
    });

    ctx.setField(label, 'data', {
      hName: 'blockquote',
      hProperties: { className: 'sidenote__aside' },
    });

    ctx.prependChild(label, [
      {
        type: 'strong',
        data: { hProperties: { className: 'sidenote__remark' } },
        children: [{ type: 'text', value: 'Sidenote:' }],
      },
      { type: 'text', value: ' ' },
    ]);
  },

  leafDirective(node, ctx) {
    if (node.name === 'toc') {
      ctx.setField(node, 'data', {
        hName: 'nav',
        hProperties: { className: 'toc' },
      });
      return;
    }

    if (!['image', 'video'].includes(node.name) || !node.attributes?.src)
      throw new Error('Invalid media directive: ' + node.name);

    const options =
      node.name === 'video'
        ? ['webm', 'width', 'height', 'poster']
        : ['scrollHeight', 'clickable'];
    for (const key of Object.keys(node.attributes)) {
      if (!['src', 'alt', 'maxWidth', 'border', ...options].includes(key))
        throw new Error('Unknown ' + node.name + ' attribute: ' + key);
    }

    const properties: Record<string, string> = { 'data-media': node.name };
    for (const [key, value] of Object.entries(node.attributes))
      properties['data-' + key.toLowerCase()] = value ?? '';

    ctx.setField(node, 'data', { hName: 'figure', hProperties: properties });
  },

  paragraph(node, ctx) {
    const image = node.children[0];

    if (
      node.children.length === 1 &&
      image?.type === 'image' &&
      !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(image.url)
    ) {
      // A tight list drops the paragraph around “- ![alt](pic.png)”.
      // Replace the whole paragraph so the figure survives that step.
      ctx.replaceNode(node, {
        type: 'leafDirective',
        name: 'image',
        attributes: {},
        children: [],
        data: {
          hName: 'figure',
          hProperties: {
            'data-media': 'image',
            'data-src': image.url,
            'data-alt': image.alt ?? '',
            ...(image.title ? { 'data-title': image.title } : {}),
          },
        },
      });
    }
  },

  code(node, ctx) {
    ctx.wrapNode(node, {
      type: 'blockquote',
      data: {
        hName: 'div',
        hProperties: {
          className: 'code-block',
          ...(node.meta === 'wrap' ? { 'data-word-wrap': '' } : {}),
        },
      },
      children: [],
    });
  },
});

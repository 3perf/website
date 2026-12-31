# [3perf.com](http://3perf.com)

This is the source code for [3perf.com](http://3perf.com), a site of PerfPerfPerf, a performance consulting agency.

## How to run website locally

1. Clone the repository:
   ```shell
   git clone --recurse-submodules git@github.com:3perf/website.git
   cd website
   ```
2. Use Node 24 and Git LFS. Check that the MP4s are real videos before
   building. A checkout with LFS pointers can build successfully and serve
   130-byte text files in place of videos. In a Git clone, run `git lfs pull`.
   Install dependencies with Yarn:
   ```shell
   yarn
   ```
3. Run a local development server:
   ```shell
   yarn dev
   ```

## Writing

A build publishes every post and adds it to RSS. Add an entry to
`HOME_CONTENT` in `src/home/ContentList/ContentList.tsx` separately to feature it on the homepage.
Omit `author` to use Ivan’s byline. An explicit author needs all four fields
(name, link, twitterId and facebookId). Reading time estimates the source
text, including code, imports and directive attributes.

Create `src/content/blog/<slug>/index.md` with frontmatter matching
`src/content.config.ts`. Put assets alongside the post. Use a standalone
`![alt](./file.png)` for a normal image. For captions or custom behavior:

```md
::toc

:::note
You can use **Markdown** here.
:::

:::sidenote[The aside goes here.]
Main text alongside the aside.
:::

::image[Caption with **emphasis**]{src="./timeline.png" alt="Request timeline" clickable border}

::video{src="./demo.mp4" width="1000" height="1500"}
```

Use `index.mdx` for interactive articles. The same note, image and TOC
syntax works in both formats. Feed readers get server-rendered HTML
without scripts, so include a link to the live demo in the prose.
Import a React component from a local file and render `<Demo client:visible />` on its own line. Leave blank
lines around block Markdown inside JSX. Use `yarn lint` and `yarn build` to
check the site and full-text RSS feed. The newsletter form needs the
`GATSBY_MAILCHIMP_3PERF_SUBSCRIBERS` environment variable on Netlify.

Media paths resolve from the Markdown file. Both directives take `src`,
`alt`, `maxWidth` in CSS pixels and the bare `border` flag. Unknown options
fail the build.

- Images take `clickable` to link to the original, and `scrollHeight` to set
  a minimum displayed height. A 1600 × 400 screenshot at `scrollHeight="200"`
  needs at least 800px of width. It scrolls on narrower screens. Avoid a
  smaller `maxWidth` because the minimum wins.
- Video `src` accepts MP4 or WebM. With an MP4 fallback, use `webm` for
  the first source. Supply both `width` and `height` to reserve space before
  metadata loads. A local `poster` defers loading until playback.

Write X posts inline. The `author` attribute is the X handle without @.
Use UTC timestamps, normal Markdown images, and
`::video` with a local poster. To quote another post, nest a three-colon
tweet inside a four-colon tweet. Only names and avatars are shared, in
`src/markdown/XPost/XPost.tsx` and `static/posts/<handle>.jpg`.

```md
:::tweet{author="iamakulov" id="1259763674409033735" date="2020-05-11T08:33:59Z"}
This is how you typically do caching BTW:
:::
```

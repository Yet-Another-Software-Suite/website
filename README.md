<h1 align="center">yassrobotics.com</h1>

<p align="center"><b>The website for Yet Another Software Suite</b><br>
Our libraries, our teams and our blog, in one place.</p>

<p align="center">
  <a href="https://github.com/Yet-Another-Software-Suite/website/actions/workflows/astro.yml"><img src="https://github.com/Yet-Another-Software-Suite/website/actions/workflows/astro.yml/badge.svg" alt="Deploy"></a>
  <a href="https://astro.build"><img src="https://img.shields.io/badge/built%20with-Astro-bc52ee" alt="Built with Astro"></a>
</p>

<p align="center">
  <a href="https://yassrobotics.com"><b>yassrobotics.com</b></a> ·
  <a href="https://yassrobotics.com/blog"><b>Blog</b></a> ·
  <a href="https://yassrobotics.com/projects">Projects</a> ·
  <a href="https://yassrobotics.com/teams">Team YASS</a> ·
  <a href="https://discord.gg/yass">Discord</a>
</p>

---

This is the source of [yassrobotics.com](https://yassrobotics.com): the home of YAGSL, YAMS, YALL, YAPL and YAMG, the teams behind them, and the YASS blog. It's a static [Astro](https://astro.build) site, styled with Tailwind CSS. Every push to `main` builds it and deploys it with GitHub Pages.

<p align="center">
  <img src=".github/assets/website-home.png" width="900" alt="The yassrobotics.com home page: Yet Another Software Suite in green pixel letters, the buttons to browse GitHub, see the libraries and join the Discord, the 4 libraries, 500+ teams and 100% open source stats, and Rivet the frog mascot.">
</p>

## Running it

You need [Node.js](https://nodejs.org) 22.12 or newer, which Astro 7 requires.

```bash
npm install
npm run dev     # a live preview at http://localhost:4321 that updates as you edit
npm run build   # the production build, into dist/. Run it before you push: it fails on a bad post.
```

## Where everything lives

| Path | What's there |
| --- | --- |
| [`src/pages/`](src/pages) | One file per page. `about.astro` is `/about`, and `blog/[slug].astro` draws every post. |
| [`src/content/blog/`](src/content/blog) | The blog posts, one Markdown file each. |
| [`src/assets/blog/`](src/assets/blog) | The posts' photos, a folder per post. |
| [`src/data/`](src/data) | The projects, teams and merch the pages list, and the blog's header images. |
| [`src/components/`](src/components) and [`src/layouts/`](src/layouts) | The navigation bar, footer, theme toggle and social feeds. |
| [`src/styles/global.css`](src/styles/global.css) | The colors, fonts and shared styles, for both the light and dark themes. |
| [`astro.config.mjs`](astro.config.mjs) | The site's settings, including its [page aliases](#page-aliases). |

## Adding a blog post

A post is one Markdown file in [`src/content/blog/`](src/content/blog). Its file name is its address: `src/content/blog/my-post.md` is at `yassrobotics.com/blog/my-post`. Use lowercase words joined by dashes, and pick it carefully, because links to the post break if it changes (see [Page aliases](#page-aliases)).

### Front matter

Every post starts with front matter between `---` lines:

```markdown
---
title: "YAMS drives the FIRST A301"
sortDate: 2026-11-05T23:00:00Z
topics: ["YAMS"]
excerpt: "One or two sentences for the blog list and link previews."
image: "yams-a301-wrapper"
imageAlt: "What the header image shows, for screen readers"
---

The post starts here.
```

| Field | Required | What it does |
| --- | --- | --- |
| `title` | Yes | The post's title, on the post and in the blog list. |
| `sortDate` | Yes | Orders the posts, newest first, and is the date shown. Give a time, such as `2026-12-03T23:00:00Z`: a bare date is read as midnight UTC and shows as the day before in American time zones. |
| `topics` | Yes | One or more of `YAMS`, `YAGSL`, `YALL`, `YAPL`, `YAMG`, `Tuning`, `Guides` and `Community`, such as `["YAMS", "YAGSL"]`. They label the post's card and decide which topic filters on the blog page show it. The list is `BLOG_TOPICS` in [`src/content.config.ts`](src/content.config.ts): add a topic there, and it gets a filter once a post uses it. |
| `excerpt` | Yes | The summary in the blog list, and the description in link previews. |
| `image` | One of these two | The header image's name in [`src/data/blogImages.js`](src/data/blogImages.js) (see [Header image](#header-image)). |
| `logoHeader` | One of these two | `true` shows the YASS logo header instead of an image. |
| `imageAlt` | With `image` | Alt text for the header image: what a reader should notice in it. |
| `imagePosition` | No | Which part of the header image to keep when it's cropped, as CSS `object-position`, such as `"center 22%"`. Defaults to `"center"`. |
| `imageFull` | No | `true` shows the whole header image at its own shape instead of cropping it to a banner. |
| `displayDate` | No | Text to show in place of the date, such as `"Fall 2026"`. `sortDate` still orders the post. |
| `source` | No | A link to where the post first appeared. It's shown at the end as "Originally posted on Chief Delphi". |

A post needs at least one topic, exactly one of `image` or `logoHeader: true`, and `imageAlt` whenever it has an `image`. The build fails with a message if either is wrong.

### Photos

Put a post's photos in their own folder, `src/assets/blog/<post-name>/`, named in the order they appear: `01-hero.png`, `02-module.png` and so on. Files in `src/assets` are optimized when the site builds, so don't put them in `public/`.

#### Header image

The header image is the banner at the top of the post and on its card in the blog list. It's imported by name, so it takes two steps:

1. Import it in [`src/data/blogImages.js`](src/data/blogImages.js) and give it a name:

   ```js
   import myPost from "../assets/blog/my-post/01-hero.png";

   export const blogImages = {
   	"my-post": myPost,
   	// ...
   };
   ```

2. Use that name in the post's front matter: `image: "my-post"`, with its `imageAlt`.

The banner is cropped to 288 pixels tall across the column, about 748 pixels wide on a desktop. An image that's 1496 by 576, twice that, shows sharp on every screen. Use `imagePosition` to keep the right part in view, or `imageFull: true` to show the whole image.

#### Photos in the post

Link a photo from the post with a path relative to the post file:

```markdown
![The config generator in light mode](../../assets/blog/my-post/02-light.png)
```

The text in the brackets is the photo's alt text: describe what the reader should notice in it. Photos fill the column's width.

- **Two photos side by side:** put them on the same line, with nothing between them. Each takes half the width, which suits tall screenshots such as phone screens.

  ```markdown
  ![The tuner on a phone](../../assets/blog/my-post/03-phone.png)![The same page in dark mode](../../assets/blog/my-post/04-phone-dark.png)
  ```

- **A logo:** end the alt text with "logo", as in `![The YALL logo](...)`. It's drawn small and centered, without a frame. In the dark theme it's inverted, which suits dark line art on a transparent background.
- **GIFs** work the same way as photos.

### Checking a post

Run `npm run dev`, open `http://localhost:4321/blog/<post-name>`, and check it:

- in both the light and dark themes,
- at phone width, where tables scroll sideways,
- in the blog list at `/blog`.

Then run `npm run build` before you push.

## Page aliases

A page alias sends an old address to a new one, so links keep working after a post is renamed. Aliases are the `redirects` in [`astro.config.mjs`](astro.config.mjs):

```js
// Posts that were renamed after they were published.
redirects: {
	"/blog/yams-a301-and-more": "/blog/yams-a301-wrapper",
},
```

To rename a published post:

1. Rename its Markdown file. Its address changes with it.
2. Add a line to `redirects`, from the old address to the new one.
3. Keep the old line forever. Links on Chief Delphi, Discord and other sites still use the old address.

The same works for any page, not just posts: add `"/old-page": "/new-page"`. The build makes a small page at the old address that sends visitors to the new one.

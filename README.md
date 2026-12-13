# markdown-editor

![markdown-editor screenshot](docs/screenshot.png)

<!-- Live demo: add the GitHub Pages link here once Pages is enabled and the deploy workflow has run. -->

A focused Markdown editor with live preview and local autosave.

## Features

- Split, editor-only, and preview-only modes
- Live Markdown rendering with tables and fenced code blocks
- Sanitized preview HTML before rendering
- Word and character counts
- Copy Markdown to the clipboard
- Download the document as a `.md` file
- Automatic saving to `localStorage`

## Run

```bash
npm ci
npm run dev
```

## Build

```bash
npm test
npm run build
npm run preview
```

Documents stay in the browser. Clearing site data removes the locally saved draft.

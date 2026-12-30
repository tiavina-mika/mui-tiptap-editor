# mui-tiptap-editor

<details>
<summary>Table of contents</summary>

- [Features](#features)
- [Installation](#installation)
  - [Compatibility](#compatibility)
- [Quick start](#quick-start)
  - [Good to know](#good-to-know)
- [Main props](#main-props)
- [Documentation](#documentation)
- [Changelog](#changelog)
- [Contributing](#contributing)
- [License](#license)

</details>

**A ready-to-use rich text editor for React: the power of [Tiptap](https://tiptap.dev/), the look of your [Material UI](https://mui.com/material-ui/) theme, in a single component.**

<!-- [START BADGES] -->
<!-- Please keep comment here to allow auto update -->
[![NPM Version](https://img.shields.io/npm/v/mui-tiptap-editor?style=flat-square)](https://www.npmjs.com/package/mui-tiptap-editor)
[![Language](https://img.shields.io/badge/language-TypeScript-blue.svg?style=flat-square)](https://www.typescriptlang.org)
[![Build](https://github.com/tiavina-mika/mui-tiptap-editor/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/tiavina-mika/mui-tiptap-editor/actions)
[![Downloads](https://img.shields.io/npm/dm/mui-tiptap-editor?style=flat-square)](https://www.npmjs.com/package/mui-tiptap-editor)
[![Contributors](https://img.shields.io/github/contributors/tiavina-mika/mui-tiptap-editor?style=flat-square)](https://github.com/tiavina-mika/mui-tiptap-editor/graphs/contributors)
[![Storybook](https://img.shields.io/badge/Storybook-View%20Components-orange?style=flat-square&logo=storybook)](https://tiavina-mika.github.io/mui-tiptap-editor)
<!-- [END BADGES] -->

**[Try the live demo →](https://mui-tiptap-editor.netlify.app/)**

Also available: [Storybook](https://tiavina-mika.github.io/mui-tiptap-editor/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tiavina-mika/mui-tiptap-editor/main/screenshots/editor-dark.png">
  <img alt="An article in the editor, with its formatting toolbar, Editor and Preview tabs, a task list, a table and a table of contents" src="https://raw.githubusercontent.com/tiavina-mika/mui-tiptap-editor/main/screenshots/editor-light.png" width="900">
</picture>

## Features

- **Complete formatting**: headings, lists, task lists, tables, quotes, code blocks, colors, fonts, alignment
- **Images, YouTube videos and links**: upload, paste or drop images, with alt text and caption
- **Mentions**: suggest people as the user types `@`
- **Ready-made interface**: Editor and Preview tabs, bubble and floating menus, table of contents, character count
- **Your theme, your language**: follows your MUI theme, and every label can be replaced
- **HTML in, HTML out**: easy to store, easy to display
- **Extensible and typed**: accepts the options of Tiptap's `useEditor`, TypeScript types included

<img alt="Demo of the editor: writing an article with headings, a mention, highlighted text, a task list and a table, then opening the preview" src="https://raw.githubusercontent.com/tiavina-mika/mui-tiptap-editor/main/screenshots/editor-demo.gif" width="900">

## Installation

```shell
npm install mui-tiptap-editor @mui/material @emotion/react @emotion/styled
# or
yarn add mui-tiptap-editor @mui/material @emotion/react @emotion/styled
```

Already using Material UI? Then `mui-tiptap-editor` is the only package to add.

### Compatibility

| Dependency | Supported versions |
|---|---|
| React | 17, 18, 19 |
| `@mui/material` | `^9.3.1` |
| Node.js | `>=18` |

The package is **ESM-only**: use `import`, not `require`.

## Quick start

```tsx
import { useState } from 'react';
import { TextEditor } from 'mui-tiptap-editor';

const App = () => {
  const [value, setValue] = useState('<p>Hello <strong>world</strong>!</p>');

  return <TextEditor label="Content" value={value} onChange={setValue} />;
};

export default App;
```

`value` and `onChange` both use an HTML string. No stylesheet to import.

To display the saved content, use `<TextEditorReadOnly value={value} />`.

### Good to know

- **Changing the content**: once the editor contains text, it ignores later changes of `value`.
  [Change its `key`](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/RECIPES.md#reset-or-replace-the-content) to reset it or load another document.
- **Empty content**: an emptied editor returns `<p></p>`, not an empty string.
- **Images**: they are stored in the HTML as base64, unless you
  [send them to your server](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/RECIPES.md#image-upload).
- **Security**: sanitize the HTML sent by users
  [before rendering it](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/RECIPES.md#display-saved-content).
- **Server rendering**: it works with Next.js, but the content is
  [only rendered in the browser](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/RECIPES.md#nextjs-and-server-rendering).

## Main props

| Prop | Type | Description |
|---|---|---|
| `value` | `string` | HTML content. |
| `onChange` | `(value: string) => void` | Called with the HTML on every change. |
| `label` | `ReactNode` | Label displayed above the editor. |
| `error` | `string` | Error message displayed below the editor. |
| `toolbar` | `IEditorToolbar[]` | Buttons of the toolbar, such as `['bold', 'italic', 'link']`. |
| `mentions` | `ITextEditorOption[]` | People who can be mentioned, as `{ label, value }`. |
| `uploadFileOptions` | `ImageUploadOptions` | Image upload: function, maximum size, accepted types. |
| `labels` | `ILabels` | Custom labels, to translate the editor. |

See [all the props](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/PROPS.md).

## Documentation

- [Recipes](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/RECIPES.md): reset, React Hook Form, image upload, mentions, saved content, character limit, Next.js
- [Customization](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/CUSTOMIZATION.md): toolbar, dark mode, styles, translations, icons
- [Props](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/docs/PROPS.md): full reference, including the Tiptap options

## Changelog

See the [changelog](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/CHANGELOG.md) for the changes
of every version.

## Contributing

Contributions are welcome. Read the
[contribution guide](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/CONTRIBUTING.md), or
[report a bug or suggest a feature](https://github.com/tiavina-mika/mui-tiptap-editor/issues/new/choose).

## License

[MIT](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/LICENSE) © [Tiavina Michael Ralainirina](https://github.com/tiavina-mika)

# mui-tiptap-editor

<details>
<summary>Table of contents</summary>

- [Features](#features)
- [Installation](#installation)
  - [Compatibility](#compatibility)
- [Quick start](#quick-start)
- [Recipes](#recipes)
  - [Reset or replace the content](#reset-or-replace-the-content)
  - [React Hook Form](#react-hook-form)
  - [Image upload](#image-upload)
  - [Mentions](#mentions)
  - [Display saved content](#display-saved-content)
  - [Character limit](#character-limit)
  - [Next.js and server rendering](#nextjs-and-server-rendering)
- [Customization](#customization)
  - [Toolbar](#toolbar)
  - [Theme and dark mode](#theme-and-dark-mode)
  - [Styles](#styles)
  - [Labels and translations](#labels-and-translations)
  - [Icons](#icons)
- [Props](#props)
  - [Content](#content)
  - [Toolbar and menus](#toolbar-and-menus)
  - [Layout and appearance](#layout-and-appearance)
  - [Mentions and upload](#mentions-and-upload)
  - [Tiptap options](#tiptap-options)
  - [TextEditorReadOnly](#texteditorreadonly)
- [Changelog](#changelog)
- [Contributing](#contributing)
- [License](#license)

</details>

**A ready-to-use rich text editor for React: the power of [Tiptap](https://tiptap.dev/), the look of your [Material UI](https://mui.com/material-ui/) theme, in a single component.**

<!-- [START BADGES] -->
<!-- Please keep comment here to allow auto update -->
[![npm version](https://img.shields.io/npm/v/mui-tiptap-editor?style=flat-square)](https://www.npmjs.com/package/mui-tiptap-editor)
[![npm downloads](https://img.shields.io/npm/dm/mui-tiptap-editor?style=flat-square)](https://www.npmjs.com/package/mui-tiptap-editor)
[![Build status](https://github.com/tiavina-mika/mui-tiptap-editor/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/tiavina-mika/mui-tiptap-editor/actions/workflows/ci-cd.yml)
[![License: MIT](https://img.shields.io/npm/l/mui-tiptap-editor?style=flat-square)](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/LICENSE)
<!-- [END BADGES] -->

**[Try the live demo →](https://mui-tiptap-editor.netlify.app/)**

Also available: [Storybook](https://tiavina-mika.github.io/mui-tiptap-editor/) · [CodeSandbox](https://codesandbox.io/s/github/tiavina-mika/mui-tiptap-editor-demo) · [Video](https://www.youtube.com/watch?v=Hi1jrH64TKs)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tiavina-mika/mui-tiptap-editor/main/screenshots/editor-dark.png">
  <img alt="An article in the editor, with its formatting toolbar, Editor and Preview tabs, a task list, a table and a table of contents" src="https://raw.githubusercontent.com/tiavina-mika/mui-tiptap-editor/main/screenshots/editor-light.png" width="900">
</picture>

## Features

- **Complete formatting**: headings, lists, task lists, tables, quotes, code blocks, colors, fonts, alignment
- **Images**: upload, paste or drop, with alt text and caption, stored on your server or inline as base64
- **Mentions**: suggest people as the user types `@`
- **YouTube videos** and links
- **Editor and Preview tabs**, bubble menu, floating menu and table of contents
- **Character and word count**, with an optional limit
- **Your theme**: colors and border radius come from your MUI theme
- **Translatable**: every label can be replaced
- **HTML in, HTML out**: easy to store, easy to display
- **Extensible**: accepts the options of Tiptap's `useEditor`
- **Written in TypeScript**, types included

## Installation

```shell
npm install mui-tiptap-editor @mui/material @emotion/react @emotion/styled
```

or

```shell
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

## Recipes

### Reset or replace the content

Once the editor contains text, it ignores later changes of `value`. Content which arrives late, for example
from an API, is displayed as long as the editor is still empty.

To clear the editor or load another document, change its `key`:

```tsx
import { useState } from 'react';
import { TextEditor } from 'mui-tiptap-editor';

const CommentForm = () => {
  const [value, setValue] = useState('');
  const [editorKey, setEditorKey] = useState(0);

  const handleReset = () => {
    setValue('');
    setEditorKey((key) => key + 1);
  };

  return (
    <>
      <TextEditor key={editorKey} value={value} onChange={setValue} />
      <button type="button" onClick={handleReset}>Reset</button>
    </>
  );
};
```

### React Hook Form

```tsx
import { Controller, useForm } from 'react-hook-form';
import { TextEditor } from 'mui-tiptap-editor';

type ArticleInput = { content: string };

const isEmptyHtml = (html: string) => !html || html === '<p></p>';

const ArticleForm = () => {
  const { control, handleSubmit } = useForm<ArticleInput>({ defaultValues: { content: '' } });

  return (
    <form onSubmit={handleSubmit((values) => console.log(values.content))}>
      <Controller
        control={control}
        name="content"
        rules={{ validate: (html) => !isEmptyHtml(html) || 'Content is required' }}
        render={({ field, fieldState }) => (
          <TextEditor
            label="Content"
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <button type="submit">Save</button>
    </form>
  );
};
```

An emptied editor returns `<p></p>`, not an empty string, hence `isEmptyHtml`. After a form `reset()`, also
change the `key` of the editor, as [shown above](#reset-or-replace-the-content).

### Image upload

Images can be added with the toolbar button, pasted or dropped. Without `uploadFile`, they are stored in the
HTML as base64. To send them to your server, return the URL of the image, or an object with its attributes:

```tsx
import { TextEditor, type TextEditorProps, type UploadResponse } from 'mui-tiptap-editor';

const uploadFile = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('https://api.example.com/files', { method: 'POST', body: formData });
  if (!response.ok) throw new Error('Upload failed');

  const { url } = await response.json();
  return { src: url, alt: file.name };
};

// declared outside of the component, so that it is not created again on every render
const uploadFileOptions: TextEditorProps['uploadFileOptions'] = {
  uploadFile,
  maxSize: 5, // MB
  maxFilesNumber: 2,
  allowedMimeTypes: ['image/jpeg', 'image/png'],
};

const App = () => <TextEditor uploadFileOptions={uploadFileOptions} />;
```

- The returned URL must start with `https://`.
- The selected image can be removed with the <kbd>Delete</kbd> key.
- These checks run in the browser: validate the files on your server too.

See [all the upload options](#mentions-and-upload).

### Mentions

```tsx
import { TextEditor, type ITextEditorOption } from 'mui-tiptap-editor';

// usually fetched from an API
const mentions: ITextEditorOption[] = [
  { label: 'Fyodor Dostoievsky', value: 'id1' },
  { label: 'J.R.R. Tolkien', value: 'id2' },
  { label: 'H.P. Lovecraft', value: 'id3' },
];

const App = () => <TextEditor mentions={mentions} userPathname="/profile" />;
```

Type `@` to open the suggestions. A mention is saved as a link to `userPathname/value`, here `/profile/id1`.

### Display saved content

```tsx
import { TextEditorReadOnly } from 'mui-tiptap-editor';

const Article = () => <TextEditorReadOnly value="<h1>Hello world!</h1>" />;
```

To display the content without loading the editor, for example on a public website, use
[`tiptap-parser`](https://www.npmjs.com/package/tiptap-parser):

```tsx
import TiptapParser from 'tiptap-parser';

const Article = () => <TiptapParser content="<h1>Hello world!</h1>" />;
```

> [!WARNING]
> Users can send any HTML to your API, not only what the editor produces. Sanitize it, for example with
> [DOMPurify](https://github.com/cure53/DOMPurify), before rendering it with `dangerouslySetInnerHTML`.

### Character limit

```tsx
<TextEditor withCharacterCount characterLimit={500} />
```

The limit applies to what the user types or pastes. A longer `value` is displayed entirely, never truncated.

### Next.js and server rendering

The components are marked with `'use client'`, so they can be imported from a Server Component. The content
itself is only rendered in the browser: it is absent from the HTML sent by the server, including with
`TextEditorReadOnly`. Keep this in mind for pages which depend on SEO.

## Customization

### Toolbar

Choose the buttons to display:

```tsx
<TextEditor toolbar={['bold', 'italic', 'underline', 'link']} />
```

| Displayed | Names |
|---|---|
| By default | `heading`, `bold`, `italic`, `strike`, `underline`, `link`, `image`, `code`, `codeBlock`, `orderedList`, `bulletList`, `align`, `blockquote`, `table`, `history`, `youtube`, `color`, `mention` |
| On request | `fontFamily`, `fontSize`, `lineHeight`, `backgroundColor`, `horizontalRule`, `highlight`, `taskList` |

Some shortcuts work even when their button is hidden: type `==text==` to highlight, or `[ ]` followed by a
space to start a task list.

### Theme and dark mode

The editor reads the closest MUI `ThemeProvider`. The text inherits the color of the page, and the links use
the default color of the browser: add `CssBaseline` with `enableColorScheme` to keep both readable in dark mode.

```tsx
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import { TextEditor } from 'mui-tiptap-editor';

const theme = createTheme({ palette: { mode: 'dark' } });

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline enableColorScheme />
    <TextEditor />
  </ThemeProvider>
);
```

### Styles

Each part of the editor accepts a class name, which works with plain CSS, CSS modules or Tailwind CSS:

```tsx
<TextEditor
  label="Content"
  rootClassName="editor"
  labelClassName="text-sm"
  tabClassName="bg-black"
  inputClassName="border border-gray-200"
  toolbarClassName="bg-gray-500"
/>
```

Use `rootClassName` to reach the elements inside:

```css
.editor .MuiTab-root.Mui-selected {
  background-color: yellow;
}
```

### Labels and translations

Give only the labels to replace, the others stay in English:

```tsx
import { TextEditor, type ILabels } from 'mui-tiptap-editor';

const labels: ILabels = {
  editor: { editor: 'Editeur', preview: 'Aperçu' },
  toolbar: { bold: 'Gras', upload: 'Ajouter une image' },
  headings: { h1: 'En-tête 1' },
  table: { table: 'Tableau', deleteColumn: 'Supprimer la colonne' },
  link: { link: 'Lien' },
  youtube: { link: 'Lien', insert: 'Insérer la vidéo Youtube' },
  upload: { fileTooLarge: 'Fichier trop volumineux' },
};

const App = () => <TextEditor labels={labels} />;
```

The groups `tableOfContent`, `textStyle` and `characterCount` are also available. See
[the full list of labels](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/src/types/labels.d.ts).

### Icons

```tsx
import { TextEditor, type ToolbarIcons } from 'mui-tiptap-editor';

const icons: ToolbarIcons = {
  bold: { src: 'https://img.icons8.com/ios-filled/50/000000/bold.png', size: 20 },
  italic: { src: 'https://img.icons8.com/ios-filled/50/000000/italic.png' }, // 18px by default
};

const App = () => <TextEditor icons={icons} />;
```

Most keys are the names used in `toolbar`, with these exceptions:

| `toolbar` name | `icons` keys |
|---|---|
| `image` | `upload` |
| `code` | `inlineCode` |
| `align` | `alignLeft`, `alignCenter`, `alignRight`, `alignJustify` |
| `history` | `undo`, `redo` |
| `heading`, `fontFamily`, `fontSize` | none, these are text menus |

## Props

All the props of `TextEditor` are optional.

### Content

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | - | HTML content. See [how to replace it](#reset-or-replace-the-content). |
| `onChange` | `(value: string) => void` | - | Called with the HTML on every change. |
| `label` | `ReactNode` | - | Label displayed above the editor. |
| `placeholder` | `string` | - | Text displayed when the editor is empty. |
| `helperText` | `ReactNode` | - | Help displayed below the editor, hidden when there is an `error`. |
| `error` | `string` | - | Error message displayed below the editor. |
| `id` | `string` | - | Unique identifier, needed when a page contains several editors. |
| `withCharacterCount` | `boolean` | `false` | Display the number of characters and words. |
| `characterLimit` | `number` | - | Maximum number of characters to type or paste. Read once, when the editor is created. |

### Toolbar and menus

| Prop | Type | Default | Description |
|---|---|---|---|
| `toolbar` | `IEditorToolbar[]` | [see above](#toolbar) | Buttons of the toolbar. |
| `toolbarPosition` | `'top' \| 'bottom'` | `'bottom'` | Position of the toolbar. |
| `withBubbleMenu` | `boolean` | `true` | Display a [menu on the selected text](https://tiptap.dev/docs/editor/extensions/functionality/bubble-menu). |
| `bubbleMenuToolbar` | `IEditorToolbar[]` | `['heading', 'bold', 'italic', 'underline', 'link', 'bulletList']` | Buttons of the bubble menu. |
| `withFloatingMenu` | `boolean` | `false` | Display a [menu on empty lines](https://tiptap.dev/docs/editor/extensions/functionality/floatingmenu). |
| `floatingMenuToolbar` | `IEditorToolbar[]` | same as `bubbleMenuToolbar` | Buttons of the floating menu. |
| `icons` | `ToolbarIcons` | - | [Custom icons](#icons), as `{ src: string; size?: number }`. |
| `labels` | `ILabels` | English | [Custom labels](#labels-and-translations). |

### Layout and appearance

| Prop | Type | Default | Description |
|---|---|---|---|
| `disableTabs` | `boolean` | `false` | Hide the Editor and Preview tabs. |
| `disableTableOfContents` | `boolean` | `true` | Set it to `false` to display the table of contents. |
| `tableOfContentPosition` | `'top' \| 'left' \| 'right'` | `'right'` | Position of the table of contents. |

<details>
<summary>Class names</summary>

| Prop | Applied to |
|---|---|
| `rootClassName` | Main container |
| `labelClassName` | Label |
| `tabsClassName` | Group of tabs |
| `tabClassName` | Each tab |
| `inputClassName` | Field, including its border |
| `toolbarClassName` | Toolbar |
| `errorClassName` | Error message |
| `tableOfContentsClassName` | Table of contents |

</details>

### Mentions and upload

| Prop | Type | Default | Description |
|---|---|---|---|
| `mentions` | `ITextEditorOption[]` | - | People who can be mentioned, as `{ label, value }`. |
| `userPathname` | `string` | `'/users'` | Start of the link of a mention. |
| `user` | `ITextEditorOption` | - | Current user. |
| `uploadFileOptions` | `ImageUploadOptions` | - | Upload options, listed below. |

<details>
<summary>Upload options</summary>

| Option | Type | Default | Description |
|---|---|---|---|
| `uploadFile` | `(file: File) => Promise<UploadResponse>` | - | Send the image to your server. Without it, images are stored as base64. |
| `maxSize` | `number` | `10` | Maximum size of an image, in MB. |
| `maxFilesNumber` | `number` | `5` | Maximum number of images pasted or dropped at once. |
| `allowedMimeTypes` | `string[] \| null` | all images | Accepted MIME types. |
| `imageMaxWidth` | `number` | `1920` | Maximum width in pixels, see below. |
| `imageMaxHeight` | `number` | `1080` | Maximum height in pixels, see below. |
| `maxMediaLegendLength` | `number` | `100` | Maximum length of a caption. |

An image is refused, not resized, when its area is larger than `imageMaxWidth` × `imageMaxHeight`.

</details>

### Tiptap options

`TextEditor` also accepts the options of Tiptap's
[`useEditor`](https://tiptap.dev/docs/editor/api/editor#settings), such as `editable`, `autofocus`, `onCreate`
or `onBlur`. Two of them replace the built-in behavior instead of extending it:

- `extensions` replaces all the built-in extensions
- `onUpdate` replaces `onChange`, which is then no longer called

### TextEditorReadOnly

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | - | HTML content to display. |
| `className` | `string` | - | Class name of the container. |

## Changelog

See the [changelog](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/CHANGELOG.md) for the changes
of every version.

## Contributing

Contributions are welcome. Read the
[contribution guide](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/CONTRIBUTING.md), or
[report a bug or suggest a feature](https://github.com/tiavina-mika/mui-tiptap-editor/issues/new/choose).

## License

[MIT](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/LICENSE) © [Tiavina Michael Ralainirina](https://github.com/tiavina-mika)

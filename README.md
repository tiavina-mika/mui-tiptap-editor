# mui-tiptap-editor

<p align="left">
A customizable and easy to use <a href="https://tiptap.dev/">Tiptap</a> styled WYSIWYG rich text editor styled with <a  href="https://mui.com/material-ui/getting-started/overview/">Material UI</a>.
</p>

<!-- [START BADGES] -->
<!-- Please keep comment here to allow auto update -->
[![NPM Version](https://img.shields.io/npm/v/mui-tiptap-editor?style=flat-square)](https://www.npmjs.com/package/mui-tiptap-editor)
[![Language](https://img.shields.io/badge/language-TypeScript-blue.svg?style=flat-square)](https://www.typescriptlang.org)
[![Build](https://github.com/tiavina-mika/mui-tiptap-editor/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/tiavina-mika/mui-tiptap-editor/actions)
[![Downloads](https://img.shields.io/npm/dm/mui-tiptap-editor?style=flat-square)](https://www.npmjs.com/package/mui-tiptap-editor)
[![Contributors](https://img.shields.io/github/contributors/tiavina-mika/mui-tiptap-editor?style=flat-square)](https://github.com/tiavina-mika/mui-tiptap-editor/graphs/contributors)
[![Storybook](https://img.shields.io/badge/Storybook-View%20Components-orange?style=flat-square&logo=storybook)](https://tiavina-mika.github.io/mui-tiptap-editor)
<!-- [END BADGES] -->
## Table of Contents

<details>

- [mui-tiptap-editor](#mui-tiptap-editor)
  - [Table of Contents](#table-of-contents)
  - [Demo](#demo)
  - [Compatibility](#compatibility)
  - [Installation](#installation)
  - [Get started](#get-started)
    - [Simple usage](#simple-usage)
    - [Using mentions](#using-mentions)
    - [Image upload](#image-upload)
    - [Read only](#read-only)
  - [Customization](#customization)
    - [Toolbar](#toolbar)
    - [Character count](#character-count)
    - [Override labels](#override-labels)
    - [Override icons](#override-icons)
    - [Styles](#styles)
      - [Root styles](#root-styles)
      - [Individual element styles](#individual-element-styles)
  - [Props](#props)
    - [`ImageUploadOptions`](#imageuploadoptions)
    - [`ToolbarIcons`](#toolbaricons)
  - [New features](#new-features)
  - [Contributing](#contributing)
  - [License](#license)

</details>

## Demo

- **[CodeSandbox demo](https://codesandbox.io/s/github/tiavina-mika/mui-tiptap-editor-demo)**
- **[Live demo](https://mui-tiptap-editor.netlify.app/)**
- **[Demo video](https://www.youtube.com/watch?v=Hi1jrH64TKs)**
- **[Storybook](https://tiavina-mika.github.io/mui-tiptap-editor/)**


<!-- <img alt="Screenshot" src="https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/screenshots/screenshot.png" /> -->
![Demo Video](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/screenshots/mui-tiptap-editor.gif)

## Compatibility

| Dependency | Supported versions |
|---|---|
| React | `^16.8.0`, `^17.0.2`, `^18.2.0`, `^19.2.0` |
| MUI (`@mui/material`) | `^9.3.1` |
| Node.js | `>=18` |

This package is **ESM-only** (`import`) — it does not ship a CommonJS (`require`) build.

## Installation

```shell

npm install mui-tiptap-editor

```
or
```shell

yarn add mui-tiptap-editor

```
Please note that [`@mui/material`](https://mui.com/material-ui/getting-started/installation/) (and their `@emotion/` peers) are peer dependencies, meaning you should ensure they are installed before installing `mui-tiptap-editor`.

```shell
npm install @mui/material @emotion/react @emotion/styled
```
or
```shell
yarn add @mui/material @emotion/react @emotion/styled
```

## Get started

### Simple usage

```tsx
import { TextEditor, TextEditorReadOnly } from 'mui-tiptap-editor';
import { useState } from "react";

function App() {
  const [value, setValue] = useState<string>("");

  const handleChange = (newValue: string) => setValue(newValue);

  return (
    <div>
      <TextEditor value={value} onChange={handleChange} />
      {value && <TextEditorReadOnly value={value} />}
    </div>
  );
}
```

### Using mentions

```tsx
import { TextEditor, ITextEditorOption } from 'mui-tiptap-editor';

// Should be fetched from an API or a database
const mentions: ITextEditorOption[] = [
  { label: "Fyodor Dostoievsky", value: "id1" },
  { label: "J.R.R. Tolkien", value: "id2" },
  { label: "H.P. Lovecraft", value: "id3" },
];

const currentUser: ITextEditorOption = mentions[0];

function App() {
  return (
    <TextEditor mentions={mentions} user={currentUser} userPathname="/profile" />
  );
}
```

### Image upload

<ul>
  <li>The image can be uploaded to the server via an API call or inserted directly into the content as a base64 string.</li>
  <li>The image can be uploaded using the upload button, or pasted or dropped.</li>
  <li>Add or modify the alt text and the caption (title) of the image.</li>
  <li>Delete the selected image using the `Delete` key on the keyboard.</li>
</ul>


```tsx
import { TextEditor, type UploadResponse } from 'mui-tiptap-editor';
// Example: Uploading an image via an API call using fetch
// The returned value must be either the image URL (string) or an object with image attributes (src, alt, id, title, etc.)
const uploadFile = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch("https://api.escuelajs.co/api/v1/files/upload", {
    method: "POST",
    body: formData,
  });
  const data = await response.json();
  // or return data.location
  return { id: data.filename, src: data.location, width: 200, height: 200 };
};

function App() {
  return (
    <TextEditor
      uploadFileOptions={{
        uploadFile, // If not provided, the image will be stored as a base64 string
        maxSize: 5,  // Default is 10MB
        maxFilesNumber: 2,  // Default is 5
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/svg+xml'], // All image types allowed if not specified
        imageMaxWidth: 400, // Default to 1920
        imageMaxHeight: 400, // Default to 1080
      }}
    />
  );
}
```

See more examples of  `TextEditor` usage [here](https://github.com/tiavina-mika/mui-tiptap-editor/tree/main/demos).

### Read only

1. **Using the built-in read-only editor:**
```tsx
import { TextEditorReadOnly } from 'mui-tiptap-editor';

<TextEditorReadOnly value="<h1>Hello world!</h1>" />
```

2. **Displaying content without using the editor:**
   If you only need to render HTML content (e.g., to display it on a website), you can use the [`tiptap-parser`](https://www.npmjs.com/package/tiptap-parser) package.

```tsx
<TiptapParser content="<h1>Hello world</h1>" />
```

## Customization

### Toolbar
<p>Display only specific menus as needed:</p>

```tsx
  <TextEditor toolbar={['bold', 'italic', 'underline']} />
```

The `fontFamily`, `fontSize`, `lineHeight`, `backgroundColor`, `horizontalRule`, `highlight` and `taskList` menus are not displayed by default, add them explicitly:

```tsx
  <TextEditor toolbar={['fontFamily', 'fontSize', 'lineHeight', 'bold', 'color', 'backgroundColor', 'horizontalRule', 'highlight', 'taskList']} />
```

Their keyboard shortcuts work even when the buttons are hidden: type `==text==` to highlight, or `[ ]` followed by a space to start a task list.

### Character count

```tsx
  <TextEditor withCharacterCount characterLimit={500} />
```

The limit applies to what the user types or pastes. A `value` which is already longer is displayed entirely, never truncated.

### Override labels
```tsx
import { TextEditor, type ILabels } from 'mui-tiptap-editor';

const labels: ILabels = {
  editor: {
    editor: "Editeur",
    preview: "Aperçu"
  },
  toolbar: {
    bold: "Gras",
    upload: "Ajouter une image",
    // ...
  },
  headings: {
    h1: "En-tête 1",
    // ...
  },
  table: {
    table: "Tableau",
    deleteColumn: "Supprimer la colonne",
    // ....
  },
  link: {
    link: "Lien",
    // ...
  },
  youtube: {
    link: "Lien",
    insert: "Insérer la vidéo Youtube",
    // ...
  },
  upload: {
    fileTooLarge: "Fichier trop volumineux",
    // ...
  }
};
function App() {
  return <TextEditor labels={labels} />;
}
```

### Override icons
```tsx
import { TextEditor, type ToolbarIcons } from 'mui-tiptap-editor';

const icons: ToolbarIcons = {
  bold: { src: "https://img.icons8.com/ios-filled/50/000000/bold.png", size: 20 },
  italic: { src: "https://img.icons8.com/ios-filled/50/000000/italic.png", size: 16 },
  underline: { src: "https://img.icons8.com/ios-filled/50/000000/underline.png" },
  youtube: { src: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAACX...', size: 15 },
  // ...
};

function App() {
  return <TextEditor icons={icons} />;
}
```

### Styles
#### Root styles

```tsx
import './index.css';

<TextEditor
  value="<p>Hello world!</p>"
  rootClassName="root"
/>
```

```css
/* ./index.css */
.root {
  background-color: #fff;
}
.root  .MuiTab-root.Mui-selected {
  background-color: yellow;
}
```

#### Individual element styles

```tsx
<TextEditor
  value="<p>Hello world!</p>"
  label="Content"
  tabClassName="bg-black"
  labelClassName="text-sm"
  inputClassName="border border-gray-200"
  toolbarClassName="bg-gray-500"
/>
}
```

## Props

|props |type                          | Default value                         | Description |
|----------------|-------------------------------|-----------------------------|-----------------------------|
|toolbar|`string[]`| heading, bold, italic, strike, link, underline, image, code, orderedList, bulletList, align, codeBlock, blockquote, table, history, youtube, color, mention| The list of toolbar buttons to display.
|placeholder|`string`|empty|Placeholder text.
|label|`string`|empty|Label for the input.
|error|`string`|empty| Error message to display
|helperText|`string`|empty| Helper text to display
|withFloatingMenu|`boolean`|false| Show or hide the [floating menu](https://tiptap.dev/docs/editor/api/extensions/floating-menu)
|withBubbleMenu|`boolean`|true| Show or hide the [bubble menu](https://tiptap.dev/docs/editor/api/extensions/bubble-menu)
|inputClassName|`string`|empty| Override input styles
|toolbarClassName|`string`|empty|  Override the toolbar menu styles
|tabsClassName|`string`|empty| Override the tabs (`preview`, `editor`) styles
|tabClassName|`string`|empty| Override a single tab’s style
|errorClassName|`string`|empty| Override the error message styles
|rootClassName|`string`|empty| Override the main container styles
|labelClassName|`string`|empty| Override the label styles
|tableOfContentsClassName|`string`|empty| Override the table of contents styles
|bubbleMenuToolbar|`string[]`|`['bold', 'italic', 'underline', 'link']`| Similar to `toolbar` props
|floatingMenuToolbar|`string[]`|`['bold', 'italic', 'underline', 'link']`| Similar to `toolbar` props
|mentions|`ITextEditorOption[]`|undefined| List of mentionable users.
|user|`ITextEditorOption`|undefined| Current user
|value|`string`|empty| Value of the input
|onChange|`(value: string) => void`|-| Function to call when the input change
|userPathname|`string`|/user| Path for mentioned user links. (eg: /user/user_id)
|labels|`ILabels`|null| Override text labels (useful for i18n).
|disableTabs|`boolean`|false| If true, the Editor/Preview tabs are hidden.
|toolbarPosition|`top or bottom`|bottom| Position of the toolbar
|id|`string`|empty| Used if using multiple editors on the same page, to identify uniquely each editor
|uploadFileOptions|`ImageUploadOptions`|null| Override image upload default options like max size, max file number, ...
|disableTableOfContents|`boolean`|true| If true, the table of contents is hidden. Set it to `false` to display it.
|tableOfContentPosition|`top, left or right`|right| Position of the table of contents (Only if `disableTableOfContents` is false).
|icons|`ToolbarIcons`|empty| Override default toolbar icons.
|withCharacterCount|`boolean`|false| Show the number of characters and words below the editor.
|characterLimit|`number`|undefined| Maximum number of characters the user can type or paste. Read once, when the editor is created.
|...all tiptap features|[EditorOptions](https://github.com/ueberdosis/tiptap/blob/e73073c02069393d858ca7d8c44b56a651417080/packages/core/src/types.ts#L52)|empty| Can access to all tiptap `useEditor` props|

See [`here`](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/src/types/text-editor.d.ts) how to use all the `TextEditor` props.

<br />

### `ImageUploadOptions`
|props |type                          | Default value                         | Description |
|----------------|-------------------------------|-----------------------------|-----------------------------|
|uploadFile|`function`|undefined|Function to upload and store images on your server.
|maxSize|`number`|10|Maximum image size in MB.
|maxFilesNumber|`number`|5|Maximum number of images uploaded at once. 
|allowedMimeTypes|`string[]`|null|Allowed MIME types (default: all).
|imageMaxWidth|`number`|1920|Maximum image width.
|imageMaxHeight|`number`|1080|Maximum image height.
|maxMediaLegendLength|`number`|100|Maximum length for image captions. 

<br />

### `ToolbarIcons`
|props |type                          | Description |
|----------------|-------------------------------|-----------------------------|
|[key: string]|`{ src: string; size?: number; }`| Object defining custom icons for toolbar buttons. The `key` should match the toolbar button name (e.g., 'bold', 'italic', 'link', etc.). The `src` is the URL of the icon image, and `size` is the desired size of the icon in pixels (18 by default).|
<br />

## New features

<table>
  <tr>
    <td>Versions</td>
    <td>Features</td>
  </tr>
  <tr>
    <th><a href="https://github.com/tiavina-mika/mui-tiptap-editor/pull/116">v3.0.0</a></th>
    <td>
      <ul>
        <li>Major upgrade: Tiptap v3.29 and MUI v9 (breaking changes).</li>
      </ul>
  </tr>
  <tr>
    <th><a href="https://github.com/tiavina-mika/mui-tiptap-editor/commit/57f1ada9b3c02015d587e273aeda025972062dfc">v2.0.0</a></th>
    <td>
      <ul>
        <li>Can use custom icons for toolbar buttons.</li>
        <li>Reduce bundle size.</li>
      </ul>
  </tr>
  <tr>
    <th><a href="https://github.com/tiavina-mika/mui-tiptap-editor/pull/103">v0.12.0</a></th>
    <td>
      <ul>
        <li>Added Table of Content.</li>
        <li>Upgrade to MUI 7</li>
      </ul>
    </td>
  <tr>
  <tr>
    <th><a href="https://github.com/tiavina-mika/mui-tiptap-editor/pull/93">v0.11.0</a></th>
    <td>
      <ul>
        <li>Added inline code and code block.</li>
      </ul>
    </td>
  <tr>
  <tr>
    <th><a href="https://github.com/tiavina-mika/mui-tiptap-editor/pull/91">v0.10.0</a></th>
    <td>
      <ul>
        <li>Toolbar can now be positioned at the top or bottom.</li>
      </ul>
    </td>
</table>

<br />

## Contributing

Read the contribution guide [here](https://github.com/tiavina-mika/mui-tiptap-editor/blob/main/CONTRIBUTING.md).

## License

[MIT](./LICENSE) © [Tiavina Michael Ralainirina](https://github.com/tiavina-mika)

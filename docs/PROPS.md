# Props

## Table of contents

- [Content](#content)
- [Toolbar and menus](#toolbar-and-menus)
- [Layout and appearance](#layout-and-appearance)
  - [Class names](#class-names)
- [Mentions and upload](#mentions-and-upload)
  - [Upload options](#upload-options)
- [Tiptap options](#tiptap-options)
- [TextEditorReadOnly](#texteditorreadonly)

All the props of `TextEditor` are optional. Back to the [README](../README.md).

## Content

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | - | HTML content. See [how to replace it](RECIPES.md#reset-or-replace-the-content). |
| `onChange` | `(value: string) => void` | - | Called with the HTML on every change. |
| `label` | `ReactNode` | - | Label displayed above the editor. |
| `placeholder` | `string` | - | Text displayed when the editor is empty. |
| `helperText` | `ReactNode` | - | Help displayed below the editor, hidden when there is an `error`. |
| `error` | `string` | - | Error message displayed below the editor. |
| `id` | `string` | - | Unique identifier, needed when a page contains several editors. |
| `withCharacterCount` | `boolean` | `false` | Display the number of characters and words. |
| `characterLimit` | `number` | - | Maximum number of characters to type or paste. Read once, when the editor is created. |

## Toolbar and menus

| Prop | Type | Default | Description |
|---|---|---|---|
| `toolbar` | `IEditorToolbar[]` | [see the list](CUSTOMIZATION.md#toolbar) | Buttons of the toolbar. |
| `toolbarPosition` | `'top' \| 'bottom'` | `'bottom'` | Position of the toolbar. |
| `withBubbleMenu` | `boolean` | `true` | Display a [menu on the selected text](https://tiptap.dev/docs/editor/extensions/functionality/bubble-menu). |
| `bubbleMenuToolbar` | `IEditorToolbar[]` | `['heading', 'bold', 'italic', 'underline', 'link', 'bulletList']` | Buttons of the bubble menu. |
| `withFloatingMenu` | `boolean` | `false` | Display a [menu on empty lines](https://tiptap.dev/docs/editor/extensions/functionality/floatingmenu). |
| `floatingMenuToolbar` | `IEditorToolbar[]` | same as `bubbleMenuToolbar` | Buttons of the floating menu. |
| `icons` | `ToolbarIcons` | - | [Custom icons](CUSTOMIZATION.md#icons), as `{ src: string; size?: number }`. |
| `labels` | `ILabels` | English | [Custom labels](CUSTOMIZATION.md#labels-and-translations). |

## Layout and appearance

| Prop | Type | Default | Description |
|---|---|---|---|
| `disableTabs` | `boolean` | `false` | Hide the Editor and Preview tabs. |
| `disableTableOfContents` | `boolean` | `true` | Set it to `false` to display the table of contents. |
| `tableOfContentPosition` | `'top' \| 'left' \| 'right'` | `'right'` | Position of the table of contents. |

### Class names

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

## Mentions and upload

| Prop | Type | Default | Description |
|---|---|---|---|
| `mentions` | `ITextEditorOption[]` | - | People who can be mentioned, as `{ label, value }`. |
| `userPathname` | `string` | `'/users'` | Start of the link of a mention. |
| `user` | `ITextEditorOption` | - | Current user. |
| `uploadFileOptions` | `ImageUploadOptions` | - | [Upload options](#upload-options). |

### Upload options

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

## Tiptap options

`TextEditor` also accepts the options of Tiptap's
[`useEditor`](https://tiptap.dev/docs/editor/api/editor#settings), such as `editable`, `autofocus`, `onCreate`
or `onBlur`. Two of them replace the built-in behavior instead of extending it:

- `extensions` replaces all the built-in extensions
- `onUpdate` replaces `onChange`, which is then no longer called

## TextEditorReadOnly

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | - | HTML content to display. |
| `className` | `string` | - | Class name of the container. |

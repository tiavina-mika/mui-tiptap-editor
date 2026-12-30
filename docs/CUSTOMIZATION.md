# Customization

## Table of contents

- [Toolbar](#toolbar)
- [Theme and dark mode](#theme-and-dark-mode)
- [Styles](#styles)
- [Labels and translations](#labels-and-translations)
- [Icons](#icons)

Adapt the editor to your application. Back to the [README](../README.md).

## Toolbar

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

## Theme and dark mode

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

## Styles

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

## Labels and translations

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

## Icons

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

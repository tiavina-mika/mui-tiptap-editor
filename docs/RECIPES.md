# Recipes

## Table of contents

- [Reset or replace the content](#reset-or-replace-the-content)
- [React Hook Form](#react-hook-form)
- [Image upload](#image-upload)
- [Mentions](#mentions)
- [Display saved content](#display-saved-content)
- [Character limit](#character-limit)
- [Next.js and server rendering](#nextjs-and-server-rendering)

Common use cases of `mui-tiptap-editor`. Back to the [README](../README.md).

## Reset or replace the content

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

## React Hook Form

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

## Image upload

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

See [all the upload options](PROPS.md#upload-options).

## Mentions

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

## Display saved content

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

## Character limit

```tsx
<TextEditor withCharacterCount characterLimit={500} />
```

The limit applies to what the user types or pastes. A longer `value` is displayed entirely, never truncated.

## Next.js and server rendering

The components are marked with `'use client'`, so they can be imported from a Server Component. The content
itself is only rendered in the browser: it is absent from the HTML sent by the server, including with
`TextEditorReadOnly`. Keep this in mind for pages which depend on SEO.

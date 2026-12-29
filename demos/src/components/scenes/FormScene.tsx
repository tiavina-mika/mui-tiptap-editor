import { zodResolver } from '@hookform/resolvers/zod';
import { TextEditorReadOnly } from 'mui-tiptap-editor';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { useLocale } from '../../hooks/useLocale';
import { createContentSchema, type ContentInput } from '../../validations/content.validations';
import ActionButton from './ActionButton';

import type { RenderEditor } from '../../types/demo.type';

type Props = {
  /** read once: the form then holds the text */
  content: string;
  /** the class of the skin, for the submitted text */
  className: string;
  renderEditor: RenderEditor;
  onChange?: (html: string) => void;
};

/** The editor as a field of React Hook Form, validated by Zod. */
const FormScene = ({ content, className, renderEditor, onChange }: Props) => {
  const { messages: { form } } = useLocale();
  const [submitted, setSubmitted] = useState('');
  const { control, handleSubmit } = useForm<ContentInput>({
    resolver: zodResolver(createContentSchema(form.required)),
    defaultValues: { content },
  });

  return (
    <>
      <h2>{form.title}</h2>
      <form className="form" onSubmit={handleSubmit((values) => setSubmitted(values.content))}>
        <Controller
          control={control}
          name="content"
          render={({ field, fieldState }) => (
            <div>
              {renderEditor({
                content: field.value,
                error: fieldState.error?.message,
                onChange: (html) => {
                  field.onChange(html);
                  onChange?.(html);
                },
              })}
            </div>
          )}
        />
        <div className="row">
          <span />
          <ActionButton isSubmit>{form.submit}</ActionButton>
        </div>
      </form>
      {submitted && (
        <>
          <h2>{form.result}</h2>
          <div className={className}><TextEditorReadOnly value={submitted} /></div>
        </>
      )}
    </>
  );
};

export default FormScene;

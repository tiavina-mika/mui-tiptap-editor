import { TextEditor, TextEditorReadOnly } from 'mui-tiptap-editor';
import { useMemo } from 'react';
import TiptapParser from 'tiptap-parser';

import { CURRENT_USER, PEOPLE } from '../../constants/editor/people.constants';
import { useLocale } from '../../hooks/useLocale';
import { getLabels } from '../../utils/label.utils';
import { getSkinClass, getSlotProps } from '../../utils/skin.utils';
import { withUploadFallback } from '../../utils/upload.utils';

import type { EditorComponent, EditorSettings, SkinId } from '../../types/demo.type';
import type { Editor } from '@tiptap/core';

type Props = {
  component: EditorComponent;
  content: string;
  settings: EditorSettings;
  skin: SkinId;
  onCreate?: (editor: Editor) => void;
  onChange?: (html: string) => void;
};

const DemoEditor = ({ component, content, settings, skin, onCreate, onChange }: Props) => {
  const { lang, messages: { upload } } = useLocale();

  // stable, otherwise the editor would create its extension again on every render
  const uploadFileOptions = useMemo(
    () => withUploadFallback(settings.uploadFileOptions, () => window.alert(upload.unreachable)),
    [settings.uploadFileOptions, upload],
  );

  if (component !== 'TextEditor') {
    return (
      <div className={getSkinClass(skin, 'root')}>
        {component === 'TiptapParser'
          ? <TiptapParser containerClassName="tiptap" content={content} />
          : <TextEditorReadOnly value={content} />}
      </div>
    );
  }

  return (
    <TextEditor
      {...getSlotProps(skin)}
      {...settings}
      labels={getLabels(lang, skin)}
      mentions={PEOPLE}
      uploadFileOptions={uploadFileOptions}
      user={CURRENT_USER}
      value={content}
      onChange={onChange}
      onCreate={({ editor }: { editor: Editor }) => onCreate?.(editor)}
    />
  );
};

export default DemoEditor;

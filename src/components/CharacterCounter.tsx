'use client';

import { FormHelperText } from '@mui/material';
import { Editor, useEditorState } from '@tiptap/react';

import type { ILabels } from '@/types/labels';

type Props = {
  editor: Editor;
  limit?: number;
  labels?: ILabels['characterCount'];
};

const CharacterCounter = ({ editor, limit, labels }: Props) => {
  const { characters, words } = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => {
      // missing when the consumer replaces the whole list of extensions
      const storage = currentEditor.storage.characterCount;

      return {
        characters: storage?.characters() ?? 0,
        words: storage?.words() ?? 0,
      };
    },
  });

  const charactersCount = limit ? `${characters}/${limit}` : characters;

  return (
    <FormHelperText
      css={{ textAlign: 'right' }}
      data-testid="character-count"
      error={!!limit && characters >= limit}
    >
      {`${charactersCount} ${labels?.characters || 'characters'} · ${words} ${labels?.words || 'words'}`}
    </FormHelperText>
  );
};

export default CharacterCounter;

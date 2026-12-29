'use client';

import { Editor } from '@tiptap/react';

import type { ChangeEvent } from 'react';

import ColorBar from './ColorBar';

type Props = {
  editor: Editor;
  id: string;
};
const ColorPicker = ({ editor, id }: Props) => {
  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    // set color in editor instance
    editor.chain().focus().setColor(value).run();
  };

  const color = editor.getAttributes('textStyle').color;

  return (
    <>
      <input
        css={{ position: 'absolute' as const, width: 0, height: 0, opacity: 0 }}
        id={id}
        type="color"
        value={color || '#000000'}
        /*
         * Use width and height to hide the color picker instead of display: none
         * Otherwise browser will place the picker in the corner (out of the Visual DOM tree)
         */
        onChange={handleInput}
      />
      <ColorBar color={color} />
    </>
  );
};

export default ColorPicker;

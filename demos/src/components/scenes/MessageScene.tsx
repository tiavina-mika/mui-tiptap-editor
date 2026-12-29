import { TextEditorReadOnly } from 'mui-tiptap-editor';

import { useLocale } from '../../hooks/useLocale';
import ActionButton from './ActionButton';

import type { ReactNode } from 'react';

type Props = {
  editor: ReactNode;
  content: string;
  /** the class of the skin, for the sent text */
  className: string;
  isDone?: boolean;
  onSend?: () => void;
  onEditAgain?: () => void;
};

const MessageScene = ({ editor, content, className, isDone, onSend, onEditAgain }: Props) => {
  const { messages: { message } } = useLocale();

  return (
    <>
      <div className="head">
        <h2>{message.title}</h2>
        <p className="sub">{message.recipient}</p>
      </div>
      {isDone
        ? <div className={className}><TextEditorReadOnly value={content} /></div>
        : <div>{editor}</div>}
      <div className="row">
        <p className="sub">{isDone ? message.sent : message.delay}</p>
        {isDone
          ? <ActionButton isSecondary onClick={onEditAgain}>{message.edit}</ActionButton>
          : <ActionButton onClick={onSend}>{message.send}</ActionButton>}
      </div>
    </>
  );
};

export default MessageScene;

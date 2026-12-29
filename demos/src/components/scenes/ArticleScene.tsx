import { TextEditorReadOnly } from 'mui-tiptap-editor';

import { useLocale } from '../../hooks/useLocale';
import ActionButton from './ActionButton';

import type { ReactNode } from 'react';

type Props = {
  editor: ReactNode;
  content: string;
  /** the class of the skin, for the published text */
  className: string;
  isDone?: boolean;
  onPublish?: () => void;
  onEditAgain?: () => void;
};

const ArticleScene = ({ editor, content, className, isDone, onPublish, onEditAgain }: Props) => {
  const { messages: { article } } = useLocale();

  return (
    <>
      <div className="row">
        <p className="sub">{isDone ? article.published : article.draft}</p>
        {isDone
          ? <ActionButton isSecondary onClick={onEditAgain}>{article.editAgain}</ActionButton>
          : <ActionButton onClick={onPublish}>{article.publish}</ActionButton>}
      </div>
      <h1>{article.title}</h1>
      {isDone
        ? <div className={className}><TextEditorReadOnly value={content} /></div>
        : <div>{editor}</div>}
    </>
  );
};

export default ArticleScene;

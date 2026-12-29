import { TextEditorReadOnly } from 'mui-tiptap-editor';

import { PEOPLE } from '../../constants/editor/people.constants';
import { useLocale } from '../../hooks/useLocale';
import ActionButton from './ActionButton';
import Post from './Post';

import type { ReactNode } from 'react';

const [HANTA, HERY, LOVA] = PEOPLE.map((person) => person.label);

const HANTA_COLOR = '#F3B6C9';

type Props = {
  editor: ReactNode;
  posts?: string[];
  onPost?: () => void;
};

const CommentScene = ({ editor, posts = [], onPost }: Props) => {
  const { messages: { comment } } = useLocale();

  return (
    <>
      <h2>{comment.title}</h2>
      <Post author={HERY} color="#FFD37A" date={comment.yesterday}>
        <TextEditorReadOnly value={comment.firstPost} />
      </Post>
      <Post author={LOVA} color="#A9D8C8" date={comment.twoHoursAgo}>
        <TextEditorReadOnly value={comment.secondPost} />
      </Post>
      {posts.map((post, index) => (
        <Post key={index} author={HANTA} color={HANTA_COLOR} date={comment.justNow}>
          <TextEditorReadOnly value={post} />
        </Post>
      ))}
      <Post author={HANTA} color={HANTA_COLOR}>
        <div>{editor}</div>
      </Post>
      <div className="row">
        <span />
        <ActionButton onClick={onPost}>{comment.post}</ActionButton>
      </div>
    </>
  );
};

export default CommentScene;

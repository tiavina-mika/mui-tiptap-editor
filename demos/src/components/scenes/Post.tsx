import type { ReactNode } from 'react';

type Props = {
  author: string;
  color: string;
  date?: string;
  children: ReactNode;
};

const Post = ({ author, color, date, children }: Props) => (
  <div className="post">
    <i style={{ background: color }}>{author.split(' ').map((word) => word[0]).join('')}</i>
    <b>
      {`${author} `}
      <span>{date}</span>
    </b>
    {children}
  </div>
);

export default Post;

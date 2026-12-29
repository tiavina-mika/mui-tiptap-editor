import { Typography } from '@mui/material';
import { useCurrentEditor } from '@tiptap/react';
import { memo } from 'react';

import type { TextEditorProps } from '@/types';
import type { Theme } from '@emotion/react';

import { ToC, type ToCItemType } from './ToC';


const classes = {
  items: (theme: Theme) => ({
    '& a': {
      color: theme.palette.text.primary,
    },
    '& .is-active a': {
      color: theme.palette.secondary.main,
    },
    '& .is-scrolled-over a': {
      color: theme.palette.text.secondary,
    },
    '& .toc-empty-state': {
      color: theme.palette.text.secondary,
    },
    '& > div:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  }),
};

const MemorizedToC = memo(ToC);

type Props = {
  tableOfContents: ToCItemType[];
  label: string | undefined;
  noContentLabel: string | undefined;
  position: TextEditorProps['tableOfContentPosition'];
  tableOfContentsClassName: string | undefined;
};
const TocBlock = ({
  tableOfContents,
  label = 'Table of contents',
  noContentLabel,
  position,
  tableOfContentsClassName,
}: Props) => {
  const { editor } = useCurrentEditor();

  return (
    <div
      className={`toc-sidebar-${position} toc-sidebar ${tableOfContentsClassName}`}
    >
      <div className="toc-sidebar-options">
        <Typography className="toc-label">{label}</Typography>
        <div className="toc-items" css={classes.items}>
          <MemorizedToC
            editor={editor}
            items={tableOfContents}
            noContentLabel={noContentLabel}
          />
        </div>
      </div>
    </div>
  );
};

export default TocBlock;

'use client';

import {
  Menu, MenuItem, Fade, Button,
} from '@mui/material';
import { Editor, useEditorState } from '@tiptap/react';
import { memo, useState } from 'react';

import type { ILabels } from '@/types/labels';
import type { Theme } from '@mui/material';
import type { Level } from '@tiptap/extension-heading';
import type { MouseEvent } from 'react';

import Icon from './Icon';
import { ChevronDownIcon } from './ToolbarIcons';

const options: Level[] = [1, 2, 3, 4, 5, 6];

const classes = {
  heading: {
    display: 'flex',
    alignItems: 'center',
  },
  button: {
    height: 32,
    fontWeight: 500,
    paddingLeft: 8,
    paddingRight: 8,
    textTransform: 'capitalize' as const,
    fontSize: 14,
    lineHeight: 1,
  },
  menuItem: (isActive: boolean, fontSize: number) => (theme: Theme) => ({
    backgroundColor: isActive ? theme.palette.grey[100] : 'transparent',
    fontSize,
  }),
};

type Props = {
  editor: Editor;
  headingLabels?: ILabels['headings'];
};
const Heading = ({ editor, headingLabels }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  /*
   * Single reactive selector instead of 6 (button) + 6 (menu items) separate `isActive` calls
   * recomputed on every render — only re-renders this component when the active heading level
   * actually changes.
   */
  const { activeLevel } = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => {
      const level = options.find((option) =>
        currentEditor?.isActive('heading', { level: option }));

      return { activeLevel: level ?? null };
    },
  });

  const normalTextLabel = headingLabels?.normalText || 'Normal text';
  const getHeadingLabel = (level: Level) => headingLabels?.[`h${level}`] || `Heading ${level}`;

  const handleOpenHeadingMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleSelectHeading = (heading: Level) => {
    editor.chain().focus().toggleHeading({ level: heading }).run();
    handleClose();
  };

  const handleSelectNormalText = () => {
    editor.chain().focus().setParagraph().run();
    handleClose();
  };

  return (
    <span css={classes.heading}>
      {/* button */}
      <Button
        className="flexRow center"
        color="inherit"
        css={classes.button}
        type="button"
        variant="text"
        onClick={handleOpenHeadingMenu}
      >
        <span css={{ marginRight: 8 }}>
          {activeLevel ? getHeadingLabel(activeLevel) : normalTextLabel}
        </span>
        {/* chevron icon */}
        <Icon>
          {ChevronDownIcon}
        </Icon>
      </Button>
      {/* menu */}
      <Menu
        anchorEl={anchorEl}
        id="select-heading-menu"
        open={Boolean(anchorEl)}
        slots={{ transition: Fade }}
        slotProps={{
          list: {
            'aria-labelledby': 'select-heading-button',
          },
        }}
        onClose={handleClose}
      >
        {/* normal text option */}
        <MenuItem onClick={handleSelectNormalText}>
          {normalTextLabel}
        </MenuItem>
        {/* heading options */}
        {options.map((option, index) => (
          <MenuItem
            key={index}
            css={classes.menuItem(
              activeLevel === option, // isActive
              (10 - index) * 3 // fontSize is decreasing
            )}
            onClick={() => handleSelectHeading(option)}
          >
            {/* override labels or default ones */}
            {getHeadingLabel(option)}
          </MenuItem>
        ))}
      </Menu>
    </span>
  );
};

export default memo(Heading);

'use client';

import { Button, Popover } from '@mui/material';
import { Editor, useEditorState } from '@tiptap/react';
import { memo, useCallback, useState } from 'react';

import type { Theme } from '@mui/material';
import type { MouseEvent } from 'react';

import { BACKGROUND_COLORS } from '@/constants/toolbar/text-style.constants';
import { getBorderColor } from '@/utils/app.utils';

import ToolBarIconButton from './ToolBarIconButton';

const classes = {
  content: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 8,
    padding: 8,
  },
  colors: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 28px)',
    justifyContent: 'center',
    gap: 6,
  },
  color: (color: string, isActive: boolean) => (theme: Theme) => ({
    width: 28,
    height: 28,
    padding: 0,
    borderRadius: 4,
    cursor: 'pointer',
    backgroundColor: color,
    border: isActive
      ? `2px solid ${theme.palette.primary.main}`
      : `1px solid ${getBorderColor(theme)}`,
  }),
  preview: (color: string) => ({
    position: 'absolute' as const,
    bottom: 7,
    height: 3,
    width: 14,
    borderRadius: 3,
    backgroundColor: color,
  }),
};

type Props = {
  editor: Editor;
  icon: string;
  iconSize: number;
  label: string;
  /** label of the button removing the current color */
  noColorLabel: string;
  split?: boolean;
  withTooltip?: boolean;
};

const BackgroundColorPicker = ({
  editor, icon, iconSize, label, noColorLabel, split = false, withTooltip = false,
}: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const { color, isDisabled } = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => ({
      color: (currentEditor.getAttributes('textStyle').backgroundColor ?? null) as string | null,
      isDisabled: !currentEditor.can().setMark('textStyle'),
    }),
  });

  const handleOpen = useCallback((event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = () => setAnchorEl(null);

  const handleSelect = (newColor: string) => {
    const chain = editor.chain().focus();

    // both color the background, so the last one chosen wins (the highlight is not always loaded)
    if (editor.schema.marks.highlight) chain.unsetHighlight();

    chain.setBackgroundColor(newColor).run();
    handleClose();
  };

  const handleReset = () => {
    editor.chain().focus().unsetBackgroundColor().run();
    handleClose();
  };

  return (
    <>
      <ToolBarIconButton
        display
        disabled={isDisabled}
        icon={icon}
        iconSize={iconSize}
        name="backgroundColor"
        split={split}
        tooltip={label}
        withTooltip={withTooltip}
        onClick={handleOpen}
      >
        {color && <span css={classes.preview(color)} />}
      </ToolBarIconButton>
      <Popover
        // the focus goes back to the text, not to the button, so the user can keep typing
        disableRestoreFocus
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <div css={classes.content}>
          <div css={classes.colors}>
            {BACKGROUND_COLORS.map((option) => (
              <button
                key={option}
                aria-label={option}
                aria-pressed={option === color}
                css={classes.color(option, option === color)}
                type="button"
                onClick={() => handleSelect(option)}
              />
            ))}
          </div>
          <Button
            color="inherit"
            css={{ textTransform: 'none' }}
            size="small"
            onClick={handleReset}
          >
            {noColorLabel}
          </Button>
        </div>
      </Popover>
    </>
  );
};

export default memo(BackgroundColorPicker);

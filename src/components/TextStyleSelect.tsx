'use client';

import {
  Button, Fade, Menu, MenuItem, Tooltip,
} from '@mui/material';
import { Editor, useEditorState } from '@tiptap/react';
import { memo, useState } from 'react';

import type { ITextEditorOption } from '@/types/text-editor';
import type { Theme } from '@mui/material';
import type { MouseEvent } from 'react';

import ChevronDown from '@/assets/icons/chevron-down.svg';
import { getBorderColor } from '@/utils/app.utils';

import Icon from './Icon';

const classes = {
  root: (split: boolean) => (theme: Theme) => ({
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch',
    borderRight: split ? `1px solid ${getBorderColor(theme)}` : 'none',
  }),
  button: {
    display: 'flex',
    gap: 8,
    minWidth: 0,
    paddingLeft: 8,
    paddingRight: 8,
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1,
    textTransform: 'none' as const,
    whiteSpace: 'nowrap' as const,
  },
};

/*
 * The browser adds quotes around the multi-word font families when it serializes the content, so
 * they are ignored to still recognize the option once the saved content is loaded again.
 */
const removeQuotes = (value: string) => value.replace(/["']/g, '');

type Props = {
  editor: Editor;
  /** attribute of the `textStyle` mark to be edited */
  attribute: 'fontFamily' | 'fontSize' | 'lineHeight';
  options: ITextEditorOption[];
  /** name of the control, also displayed when no value is set */
  label: string;
  /** label of the option removing the current value */
  defaultLabel: string;
  split?: boolean;
  withTooltip?: boolean;
};

const TextStyleSelect = ({
  editor, attribute, options, label, defaultLabel, split = false, withTooltip = false,
}: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const { value, isDisabled } = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => ({
      value: (currentEditor.getAttributes('textStyle')[attribute] ?? null) as string | null,
      isDisabled: !currentEditor.can().setMark('textStyle'),
    }),
  });

  // pasted content can hold a value which is not in the options, so display it as it is
  const selectedOption = options.find((option) => !!value && option.value === removeQuotes(value));
  const currentLabel = selectedOption?.label ?? value ?? label;

  const handleOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);

  const handleClose = () => setAnchorEl(null);

  const handleSelect = (newValue: string) => {
    editor.chain().focus().setMark('textStyle', { [attribute]: newValue }).run();
    handleClose();
  };

  const handleReset = () => {
    editor.chain().focus().setMark('textStyle', { [attribute]: null }).removeEmptyTextStyle().run();
    handleClose();
  };

  return (
    <span css={classes.root(split)} data-testid={attribute}>
      <Tooltip arrow title={withTooltip ? label : ''}>
        {/* a disabled button fires no event, so the tooltip needs this wrapper */}
        <span>
          <Button
            aria-expanded={Boolean(anchorEl)}
            aria-haspopup="menu"
            aria-label={value ? `${label}: ${currentLabel}` : label}
            color="inherit"
            css={classes.button}
            disabled={isDisabled}
            type="button"
            variant="text"
            onClick={handleOpen}
          >
            {currentLabel}
            <Icon>
              <img alt="" src={ChevronDown} />
            </Icon>
          </Button>
        </span>
      </Tooltip>
      <Menu
        // the focus goes back to the text, not to the button, so the user can keep typing
        disableRestoreFocus
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        slots={{ transition: Fade }}
        onClose={handleClose}
      >
        <MenuItem selected={!value} onClick={handleReset}>
          {defaultLabel}
        </MenuItem>
        {options.map((option) => (
          <MenuItem
            key={option.value}
            css={attribute === 'fontFamily' ? { fontFamily: option.value } : undefined}
            selected={option === selectedOption}
            onClick={() => handleSelect(option.value)}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </span>
  );
};

export default memo(TextStyleSelect);

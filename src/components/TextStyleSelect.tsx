'use client';

import {
  Button, Fade, Menu, MenuItem, Tooltip,
} from '@mui/material';
import { Editor, useEditorState } from '@tiptap/react';
import { memo, useState } from 'react';

import type { ITextEditorOption } from '@/types/text-editor';
import type { MouseEvent, ReactNode } from 'react';

import Icon from './Icon';
import { ChevronDownIcon } from './ToolbarIcons';

const classes = {
  root: {
    display: 'flex',
    alignItems: 'center',
  },
  button: {
    display: 'flex',
    gap: 8,
    minWidth: 0,
    height: 32,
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
  /** name of the control, also displayed when no value is set and there is no icon */
  label: string;
  /** label of the option removing the current value */
  defaultLabel: string;
  /** displayed instead of the current value, which is then given by the tooltip and the menu */
  icon?: ReactNode;
  iconSize?: number;
  withTooltip?: boolean;
};

const TextStyleSelect = ({
  editor, attribute, options, label, defaultLabel, icon, iconSize = 18, withTooltip = false,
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
  const fullLabel = value ? `${label}: ${currentLabel}` : label;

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
    <span css={classes.root} data-testid={attribute}>
      <Tooltip arrow title={withTooltip ? (icon ? fullLabel : label) : ''}>
        {/* a disabled button fires no event, so the tooltip needs this wrapper */}
        <span>
          <Button
            aria-expanded={Boolean(anchorEl)}
            aria-haspopup="menu"
            aria-label={fullLabel}
            color="inherit"
            css={classes.button}
            disabled={isDisabled}
            type="button"
            variant="text"
            onClick={handleOpen}
          >
            {icon ? (
              <Icon size={iconSize}>
                {typeof icon === 'string' ? <img alt="" src={icon} width={iconSize} /> : icon}
              </Icon>
            ) : currentLabel}
            <Icon>
              {ChevronDownIcon}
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

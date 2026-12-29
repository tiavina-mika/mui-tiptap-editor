'use client';

/**
 *
 * Edit image alt text in Tiptap editor
 *
 * inspired by:
 * https://github.com/angelikatyborska/tiptap-image-alt-text/tree/main
 * https://angelika.me/2023/02/26/how-to-add-editing-image-alt-text-tiptap/
 * https://github.com/ueberdosis/tiptap/issues/2912
 * https://tiptap.dev/docs/editor/extensions/functionality/filehandler
 *
 */

import {
  IconButton, Stack, TextField, Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';

import type { Theme } from '@mui/material';
import type { ChangeEvent } from 'react';

import Dialog from '@/components/Dialog';
import Icon from '@/components/Icon';
import { AddIcon, CloseIcon, EditIcon } from '@/components/ToolbarIcons';
import { checkAlt, checkLegend } from '@/utils/app.utils';

type Props = {
  defaultValue: string;
  onConfirm: (value: Record<string, string>) => void;
  label: string;
  attrName?: 'alt' | 'title';
  invalidErrorMessage?: string;
  maxLegendLength?: number;
};

const classes = {
  imageTextRoot: (theme: Theme) => ({
    maxWidth: '100%',
    padding: '0 4px',
    border: '1px solid ' + theme.palette.divider,
    backgroundColor: theme.palette.background.paper,
    overflow: 'hidden',
  }),
  addButton: (theme: Theme) => ({
    gap: 4,
    color: theme.palette.text.secondary,
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    borderRadius: 4,
    padding: '4px 4px 4px 12px !important',
    fontSize: '14px !important',
  }),
  legend: (theme: Theme) => ({
    color: theme.palette.text.secondary,
  }),
};

/*
 * display only in editable mode
 * NOTE: if displaying the html string outside of the editor, hide this by using css
 */

const ImageText = ({
  defaultValue,
  onConfirm,
  label,
  attrName = 'alt',
  invalidErrorMessage,
  maxLegendLength = 100,
}: Props) => {
  const [open, setOpen] = useState<boolean>(false);
  const [isClear, setIsClear] = useState<boolean>(false);
  const [value, setValue] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    setValue(defaultValue || '');
  }, [defaultValue]);

  const handleOpen = () => {
    setOpen(true);
    setError('');
  };
  const handleClose = () => setOpen(false);

  const toggleClear = () => setIsClear(!isClear);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    let isValidInput;
    let errorMessage;

    if (attrName === 'alt') {
      const { isValid, message } = checkAlt(value);

      isValidInput = isValid;
      errorMessage = message;
    }
    else {
      const { isValid, message } = checkLegend(value, maxLegendLength);

      isValidInput = isValid;
      errorMessage = message;
    }

    if (isValidInput) {
      setValue(value);
      setError('');
      return;
    }
    setError(invalidErrorMessage || errorMessage);
  };

  const handleConfirm = async () => {
    await onConfirm({ [attrName]: value });
    setOpen(false);
    /*
     * if delete this current node (each image)
     * deleteNode();
     */
  };

  // remove the current node
  const handleDelete = async () => {
    await onConfirm({ [attrName]: '' });
    setValue('');
    toggleClear();
  };

  if (isClear) return;

  return (
    <>
      <Stack
        className="tiptap-legend-text"
        css={classes.imageTextRoot}
        direction="row"
        spacing={0}
        sx={{
          alignItems: 'center',
        }}
      >
        {value && !error
          ? (
            <Stack
              direction="row"
              spacing={2}
              sx={{
                alignItems: 'center',
              }}
            >
              <Typography>{value}</Typography>
              <IconButton
                aria-label="edit"
                size="small"
                type="button"
                onClick={handleOpen}
              >
                <Icon>
                  {EditIcon}
                </Icon>
              </IconButton>
            </Stack>
          ) : (
            // legend
            (
              <button
                className="flexRow itemsCenter"
                css={classes.addButton}
                type="button"
                onClick={handleOpen}
              >
                <Icon>
                  {AddIcon}
                </Icon>
                <Typography css={classes.legend}>{label}</Typography>
              </button>
            )
          )}
        <IconButton
          aria-label="close"
          size="small"
          type="button"
          onClick={handleDelete}
        >
          <Icon>
            {CloseIcon}
          </Icon>
        </IconButton>
      </Stack>
      {/* dialog form */}
      <Dialog
        fullWidth
        maxWidth="xs"
        open={open}
        title={label}
        onClose={handleClose}
        onPrimaryButtonAction={handleConfirm}
      >
        <TextField
          fullWidth
          error={!!error}
          helperText={error || (attrName === 'title' ? `${value.length}/${maxLegendLength}` : '')}
          value={value}
          onChange={handleChange}
          {...(attrName === 'title' ? { rows: 4, multiline: true } : {})}
        />
      </Dialog>
    </>
  );
};

export default ImageText;

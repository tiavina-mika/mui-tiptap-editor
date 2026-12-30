'use client';

import {
  List, ListItem, ListItemButton, ListItemText,
} from '@mui/material';
import {
  forwardRef, useEffect, useImperativeHandle, useState,
} from 'react';

import type { ITextEditorOption } from '../../types';
import type { Theme } from '@mui/material';
import type { SuggestionProps } from '@tiptap/suggestion';

import { getBorderRadius, getPalette } from '../../utils/app.utils';

const classes = {
  list: (theme: Theme) => ({
    width: '100%',
    maxWidth: 360,
    minWidth: 160,
    paddingTop: 4,
    paddingBottom: 4,
    boxSizing: 'border-box' as const,
    backgroundColor: getPalette(theme).background.paper,
    border: `1px solid ${getPalette(theme).divider}`,
    borderRadius: getBorderRadius(theme),
    boxShadow: theme.shadows[4],
    position: 'relative' as const,
    // the list is outside of the editor: above its sticky toolbar, and above a dialog containing it
    zIndex: theme.zIndex.modal,
    overflow: 'auto',
    maxHeight: 300,
    '& ul': { padding: 0 },
  }),
  item: (theme: Theme) => ({
    '& .MuiTypography-root': {
      color: getPalette(theme).text.primary,
    },
  }),
};

type Props = {
  command: (value: { id: string; label: string }) => void;
} & SuggestionProps<ITextEditorOption>; // items should be an select option
const Mentions = forwardRef<any, Props>(({ items, command }, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = (index: number) => {
    const item = items[index];

    if (item) {
      command({ id: item.value, label: item.label });
    }
  };

  const upHandler = () => {
    setSelectedIndex((selectedIndex + items.length - 1) % items.length);
  };

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % items.length);
  };

  const enterHandler = () => {
    selectItem(selectedIndex);
  };

  useEffect(() => setSelectedIndex(0), [items]);

  useImperativeHandle(
    ref,
    (): { onKeyDown: ({ event }: { event: KeyboardEvent }) => boolean } => ({
      onKeyDown: ({ event }: { event: KeyboardEvent }): boolean => {
        if (event.key === 'ArrowUp') {
          upHandler();
          return true;
        }

        if (event.key === 'ArrowDown') {
          downHandler();
          return true;
        }

        if (event.key === 'Enter') {
          enterHandler();
          return true;
        }

        return false;
      },
    })
  );

  return (
    <List css={classes.list}>
      {items.length ? (
        items.map((item: ITextEditorOption, index: number) => (
          <ListItem key={index} disablePadding>
            <ListItemButton
              dense
              className={`item ${index === selectedIndex ? 'is-selected' : ''}`}
              selected={index === selectedIndex}
              onClick={() => selectItem(index)}
            >
              <ListItemText css={classes.item} primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))
      ) : (
        <ListItem disablePadding>
          <ListItemButton dense>
            <ListItemText css={classes.item} primary="No results" />
          </ListItemButton>
        </ListItem>
      )}
    </List>
  );
});

export default Mentions;

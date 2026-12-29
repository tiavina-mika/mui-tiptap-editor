'use client';

import { IconButton, Tooltip, type Theme } from '@mui/material';
import { useCurrentEditor, useEditorState } from '@tiptap/react';
import { Fragment, memo } from 'react';


import type { ToolbarItem } from '@/types/toolbar';
import type { ReactNode } from 'react';

import { getBorderRadius, getPalette } from '@/utils/app.utils';

import Icon from './Icon';

const classes = {
  button: (isActive: boolean) => (theme: Theme) => {
    const { primary, text } = getPalette(theme);

    return {
      position: 'relative' as const,
      width: 32,
      height: 32,
      padding: 0,
      borderRadius: getBorderRadius(theme),
      color: text.primary,
      backgroundColor: isActive ? `color-mix(in srgb, ${primary.main} 20%, transparent)` : 'transparent',
      '&:hover': {
        backgroundColor: isActive
          ? `color-mix(in srgb, ${primary.main} 28%, transparent)`
          : `color-mix(in srgb, ${text.primary} 9%, transparent)`,
      },
      '&.Mui-disabled': {
        color: text.primary,
        opacity: 0.4,
      },
    };
  },
  // covers the button, so that a click anywhere on it reaches the input
  label: {
    position: 'absolute' as const,
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
};

type Props = ToolbarItem & {
  children?: ReactNode;
  display?: boolean;
};
const ToolBarIconButton = ({
  disabled,
  id,
  active,
  name,
  icon,
  iconSize = 18,
  onClick,
  children,
  withTooltip = false,
  tooltip,
  display = false,
}: Props) => {
  const { editor } = useCurrentEditor();

  /*
   * Subscribed individually to the editor's transactions (instead of relying on the parent
   * Toolbar to re-render top-down), so this button only re-renders when its own active state
   * actually changes — combined with `React.memo` below, unrelated buttons stay untouched.
   */
  /*
   * `useEditorState`'s return type is unioned with `null` when `editor` may be null, even
   * though the selector itself always returns a boolean — coerce it back at the call site.
   */
  const isActive = !!useEditorState({
    editor,
    selector: ({ editor }) => !!editor?.isActive(active || name), // the order is important
  });

  // if the menu has an id, we need to use a label (use htmlFor)
  const LabelComponent = id ? 'label' : Fragment;
  // label props if the menu has an id
  const labelProps = id ? { htmlFor: id, css: classes.label } : {};

  if (!editor) {
    return null;
  }

  if (!display) return null;

  const component = (
    <span data-testid={name}>
      <IconButton
        aria-label={tooltip || name}
        css={classes.button(isActive)}
        disabled={disabled}
        onClick={onClick}
      >
        <LabelComponent {...labelProps}>
          <Icon size={iconSize}>
            {typeof icon === 'string' ? <img alt="" src={icon} width={iconSize} /> : icon}
          </Icon>
        </LabelComponent>
        {/* component used with label */}
        {children}
      </IconButton>
    </span>
  );

  return withTooltip ? (
    <Tooltip arrow title={tooltip || ''}>
      {component}
    </Tooltip>
  ) : (
    component
  );
};

export default memo(ToolBarIconButton);

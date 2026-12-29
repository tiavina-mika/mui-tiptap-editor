import {
  type SyntheticEvent, useEffect, useRef, useState,
} from 'react';

import { useLocale } from '../hooks/useLocale';

import type { Editor } from '@tiptap/core';

const VALID_LINK = /^(https:\/\/|mailto:|tel:)/;

type Props = {
  getEditor: () => Editor | null;
};

/** Asks for the address of a link, in place of the `window.prompt` of the link button. */
const LinkDialog = ({ getEditor }: Props) => {
  const { messages: { link } } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [url, setUrl] = useState('');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const editor = getEditor();
      const isLinkButton = event.target instanceof Element && event.target.closest('[data-testid=link]');

      if (!editor || !isLinkButton) return;

      event.preventDefault();
      event.stopPropagation();
      setUrl(editor.getAttributes('link').href || '');
      setHasError(false);
      dialogRef.current?.showModal();
    };

    // while capturing, to run before the button itself
    window.addEventListener('click', handleClick, true);

    return () => window.removeEventListener('click', handleClick, true);
  }, [getEditor]);

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    const href = url.trim();

    if (href && !VALID_LINK.test(href)) {
      setHasError(true);

      return;
    }

    dialogRef.current?.close();
    const chain = getEditor()?.chain().focus().extendMarkRange('link');

    if (href) chain?.setMark('link', { href }).run();
    else chain?.unsetMark('link').run();
  };

  return (
    <dialog ref={dialogRef}>
      <form method="dialog" onSubmit={handleSubmit}>
        <h2>{link.title}</h2>
        <input
          aria-label={link.title}
          autoComplete="off"
          inputMode="url"
          placeholder="https://"
          type="text"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
        />
        <p role="alert">{hasError && link.invalid}</p>
        <div>
          <button className="btn" type="button" onClick={() => dialogRef.current?.close()}>
            {link.cancel}
          </button>
          <button className="btn on" type="submit">{link.apply}</button>
        </div>
      </form>
    </dialog>
  );
};

export default LinkDialog;

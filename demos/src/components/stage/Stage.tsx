import {
  type Dispatch, type MouseEvent, useEffect, useRef,
} from 'react';

import { FONTS } from '../../constants/look/look.constants';
import { PEOPLE } from '../../constants/editor/people.constants';
import { useLocale } from '../../hooks/useLocale';
import { isEmptyHtml } from '../../utils/html.utils';
import { removeSetting } from '../../utils/screen.utils';
import AnatomyMarks from './AnatomyMarks';
import ScreenView from './ScreenView';

import type { StageAction, StageState } from '../../reducers/stage.reducer';
import type { Look, ThemeMode } from '../../types/demo.type';
import type { Editor } from '@tiptap/core';

/** the text selected at the start on the screen of the bubble menu */
const SELECTION_LENGTH = 15;

type Props = {
  state: StageState;
  dispatch: Dispatch<StageAction>;
  content: string;
  look: Look;
  mode: ThemeMode;
  hasAnatomy: boolean;
  isSmall: boolean;
  onEditorCreate: (editor: Editor) => void;
  onTableOfContentsClick: () => void;
  onToast: (message: string) => void;
};

const Stage = ({
  state, dispatch, content, look, mode, hasAnatomy, isSmall, onEditorCreate,
  onTableOfContentsClick, onToast,
}: Props) => {
  const { messages } = useLocale();
  const scrollRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const { screen, settings, documents, progress, transition } = state;

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [transition.id]);

  /** What a screen does by itself once its editor is there. */
  const handleCreate = (editor: Editor) => {
    onEditorCreate(editor);
    const shouldMention = screen.id === 'mention' && !documents.mention;

    setTimeout(() => {
      if (editor.isDestroyed) return;

      if (shouldMention) {
        editor.chain().insertContentAt(editor.state.doc.content.size - 1, [
          { type: 'mention', attrs: { id: PEOPLE[2] } },
          { type: 'text', text: ' ' },
        ]).run();
      }

      if (screen.shouldSelectText && !isSmall) {
        const { firstChild } = editor.state.doc;
        const from = editor.getText() && firstChild ? firstChild.nodeSize + 1 : 1;

        editor.chain().focus().setTextSelection({ from, to: from + SELECTION_LENGTH }).run();
      }
    }, 60);
  };

  const handlePost = () => {
    if (isEmptyHtml(content)) onToast(messages.comment.empty);
    else dispatch({ type: 'post', html: content });
  };

  const handleSend = () => {
    if (isEmptyHtml(content)) onToast(messages.message.empty);
    else dispatch({ type: 'changeProgress', progress: { isDone: true } });
  };

  const handleSave = () => {
    if (isEmptyHtml(content)) {
      dispatch({
        type: 'changeSettings',
        settings: { ...settings, error: messages.product.required },
      });

      return;
    }

    dispatch({ type: 'changeSettings', settings: removeSetting(settings, 'error') });
    onToast(messages.product.saved);
  };

  const handleSubmit = {
    article: () => dispatch({ type: 'changeProgress', progress: { isDone: true } }),
    comment: handlePost,
    message: handleSend,
    product: handleSave,
    form: undefined,
    async: undefined,
  };

  const handleLinkClick = (event: MouseEvent) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;

    if (!link) return;

    event.preventDefault();
    const href = link.getAttribute('href')!;

    if (link.closest('.toc-items')) {
      // the text scrolls inside the frame here, not in the window
      mountRef.current
        ?.querySelector(`[data-toc-id="${CSS.escape(href.slice(1))}"]`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(onTableOfContentsClick);
    } else if (!link.closest('[contenteditable=true]')) {
      onToast(`${messages.link.to} ${href}`);
    }
  };

  const animation = { forward: 'enter', back: 'enter back' };

  return (
    <main className="stage">
      <div
        className={`frame ${look.device}`}
        data-dark={mode === 'dark' ? '' : undefined}
        style={{ fontFamily: FONTS[look.font].family }}
        onClick={handleLinkClick}
      >
        <div ref={scrollRef} className="scr">
          <div ref={mountRef}>
            <div
              key={transition.id}
              className={transition.direction ? animation[transition.direction] : undefined}
            >
              <ScreenView
                content={content}
                editorVersion={state.editorVersion}
                progress={progress}
                screen={screen}
                settings={settings}
                skin={look.skin}
                onChange={(html) => dispatch({ type: 'write', screenId: screen.id, html })}
                onCreate={handleCreate}
                onEditAgain={() => dispatch({ type: 'changeProgress', progress: { isDone: false } })}
                onSubmit={screen.scene && handleSubmit[screen.scene]}
              />
            </div>
          </div>
          {hasAnatomy && <AnatomyMarks look={look} mountRef={mountRef} scrollRef={scrollRef} />}
        </div>
      </div>
    </main>
  );
};

export default Stage;

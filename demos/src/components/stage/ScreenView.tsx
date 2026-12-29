import ArticleScene from '../scenes/ArticleScene';
import AsyncScene from '../scenes/AsyncScene';
import CommentScene from '../scenes/CommentScene';
import FormScene from '../scenes/FormScene';
import MessageScene from '../scenes/MessageScene';
import ProductScene from '../scenes/ProductScene';
import { useLocale } from '../../hooks/useLocale';
import { getSkinClass } from '../../utils/skin.utils';
import DemoEditor from './DemoEditor';

import type {
  EditorSettings, RenderEditor, SceneProgress, Screen, SkinId,
} from '../../types/demo.type';
import type { Editor } from '@tiptap/core';

type Props = {
  screen: Screen;
  settings: EditorSettings;
  content: string;
  progress: SceneProgress;
  editorVersion: number;
  skin: SkinId;
  onCreate?: (editor: Editor) => void;
  onChange?: (html: string) => void;
  onSubmit?: () => void;
  onEditAgain?: () => void;
};

/** A screen: the editor, in the application drawn around it if there is one. */
const ScreenView = ({
  screen, settings, content, progress, editorVersion, skin, onCreate, onChange, onSubmit,
  onEditAgain,
}: Props) => {
  const { lang } = useLocale();

  // the options that the editor reads once: changing one creates it again, with its text
  const editorKey = [
    screen.id, editorVersion, lang, settings.placeholder, settings.characterLimit,
    settings.disableTableOfContents, settings.withFloatingMenu, settings.withBubbleMenu,
  ].join('|');

  const renderEditor: RenderEditor = (props) => (
    <DemoEditor
      key={editorKey}
      component={screen.component ?? 'TextEditor'}
      content={props.content}
      settings={props.error ? { ...settings, error: props.error } : settings}
      skin={skin}
      onChange={props.onChange ?? onChange}
      onCreate={onCreate}
    />
  );
  const editor = renderEditor({ content });

  const result = { content, isDone: progress.isDone, className: getSkinClass(skin, 'root') };

  return (
    <div className="ctx">
      {!screen.scene && editor}
      {screen.scene === 'article' && (
        <ArticleScene {...result} editor={editor} onEditAgain={onEditAgain} onPublish={onSubmit} />
      )}
      {screen.scene === 'comment' && (
        <CommentScene editor={editor} posts={progress.posts} onPost={onSubmit} />
      )}
      {screen.scene === 'message' && (
        <MessageScene {...result} editor={editor} onEditAgain={onEditAgain} onSend={onSubmit} />
      )}
      {screen.scene === 'product' && <ProductScene editor={editor} onSave={onSubmit} />}
      {screen.scene === 'form' && (
        // the form holds the text: a text changed from outside needs a new form
        <FormScene
          key={`${editorVersion}|${lang}`}
          className={result.className}
          content={content}
          renderEditor={renderEditor}
          onChange={onChange}
        />
      )}
      {screen.scene === 'async' && <AsyncScene content={content} renderEditor={renderEditor} />}
    </div>
  );
};

export default ScreenView;

import type { IEditorToolbar, TextEditorProps, ToolbarIcons } from 'mui-tiptap-editor';
import type { ReactNode } from 'react';

export type Lang = 'fr' | 'en';

export type Localized<T = string> = Record<Lang, T>;

export type ThemeMode = 'light' | 'dark';

export type SkinId = 'doc' | 'origin' | 'soft' | 'press';

export type FontId = 'grotesk' | 'roboto' | 'literata' | 'system';

export type Device = 'desktop' | 'tablet' | 'mobile';

/** What the reader changes in the appearance settings. */
export type Look = {
  skin: SkinId;
  color: string;
  radius: number;
  font: FontId;
  device: Device;
};

export type TextSetting = 'label' | 'placeholder' | 'helperText' | 'error';

export type TableOfContentPosition = 'left' | 'right' | 'top';

/** The props of the editor that a screen sets, and that the settings panel changes. */
export type EditorSettings = {
  toolbar?: IEditorToolbar[];
  toolbarPosition?: 'top' | 'bottom';
  bubbleMenuToolbar?: IEditorToolbar[];
  floatingMenuToolbar?: IEditorToolbar[];
  disableTabs?: boolean;
  withBubbleMenu?: boolean;
  withFloatingMenu?: boolean;
  withCharacterCount?: boolean;
  characterLimit?: number;
  disableTableOfContents?: boolean;
  tableOfContentPosition?: TableOfContentPosition;
  uploadFileOptions?: TextEditorProps['uploadFileOptions'];
  userPathname?: string;
  icons?: ToolbarIcons;
} & Partial<Record<TextSetting, string>>;

export type ScreenSettings =
  Omit<EditorSettings, TextSetting> & Partial<Record<TextSetting, Localized>>;

export type SceneId = 'article' | 'comment' | 'message' | 'product' | 'form' | 'async';

/** What displays the text: the last two only read it. */
export type EditorComponent = 'TextEditor' | 'TextEditorReadOnly' | 'TiptapParser';

/** Draws the editor of a screen, for a scene that gives it a value of its own. */
export type RenderEditor = (props: {
  content: string;
  error?: string;
  onChange?: (html: string) => void;
}) => ReactNode;

export type Screen = {
  id: string;
  title: Localized;
  tip: Localized;
  /** the sample text, none for a screen that starts empty */
  sample?: Localized;
  settings: ScreenSettings;
  /** the application drawn around the editor */
  scene?: SceneId;
  /** @default 'TextEditor' */
  component?: EditorComponent;
  /** if true, some text is selected at the start, which opens the bubble menu */
  shouldSelectText?: boolean;
};

export type Section = {
  title: Localized;
  screens: Screen[];
};

/** What the reader did in the application drawn around the editor. */
export type SceneProgress = {
  isDone?: boolean;
  posts?: string[];
};

export type PanelId = 'screens' | 'tweaks' | 'code';

export type CodeTab = 'jsx' | 'css' | 'html';

export type Direction = 'forward' | 'back';

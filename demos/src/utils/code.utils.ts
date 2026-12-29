import { SLOTS } from '../constants/editor/slots.constants';
import { DEFAULT_TOOLS } from '../constants/editor/toolbar.constants';
import { getSkinClass } from './skin.utils';
import { getThemeOptions } from './theme.utils';

import type {
  EditorComponent, EditorSettings, Lang, Look, ThemeMode,
} from '../types/demo.type';

type CodeToken = {
  text: string;
  /** c: comment, s: string, t: tag */
  kind?: 'c' | 's' | 't';
};

const MAX_PROP_LENGTH = 48;
const MAX_LIST_LINE_LENGTH = 38;

const toJs = (value: unknown): string => {
  if (typeof value === 'string') return `'${value.replace(/'/g, "\\'")}'`;
  if (Array.isArray(value)) return `[${value.map(toJs).join(', ')}]`;
  if (value && typeof value === 'object') {
    // a function is shown by its name alone, as a shorthand property
    const items = Object.entries(value).map(([key, item]) =>
      (typeof item === 'function' ? key : `${key}: ${toJs(item)}`));

    return `{ ${items.join(', ')} }`;
  }

  return String(value);
};

const toListLines = (items: unknown[]) =>
  items.map(toJs).reduce<string[]>((lines, item) => {
    const last = lines.at(-1);

    return last && (last + item).length < MAX_LIST_LINE_LENGTH
      ? [...lines.slice(0, -1), `${last}, ${item}`]
      : [...lines, item];
  }, []);

const toJsxProp = ([name, value]: [string, unknown]) => {
  if (name === 'icons') return 'icons={icons}';
  if (value === true) return name;
  if (typeof value === 'string' && !value.includes('"')) return `${name}="${value}"`;

  const prop = `${name}={${toJs(value)}}`;

  if (!Array.isArray(value) || prop.length < MAX_PROP_LENGTH) return prop;

  return `${name}={[\n      ${toListLines(value).join(',\n      ')},\n    ]}`;
};

const getClassProps = (settings: EditorSettings, skin: Look['skin']) => {
  if (skin === 'origin') return [];

  const isUsed = {
    root: true,
    input: true,
    toolbar: true,
    tabs: !settings.disableTabs,
    tab: !settings.disableTabs,
    label: !!settings.label,
    error: !!settings.error,
    tableOfContents: settings.disableTableOfContents === false,
  };

  return SLOTS.filter((slot) => isUsed[slot])
    .map((slot) => `${slot}ClassName="${getSkinClass(skin, slot)}"`);
};

const getThemeCode = (look: Look, mode: ThemeMode) => {
  const { palette, shape, typography } = getThemeOptions(look, mode);

  return `const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: '${palette.mode}',
    primary: { main: '${palette.primary.main}' },
  },
  shape: { borderRadius: ${shape.borderRadius} },
  typography: {
    fontFamily: ${JSON.stringify(typography.fontFamily)},
  },
});`;
};

type JsxCodeOptions = {
  settings: EditorSettings;
  component: EditorComponent;
  isFormField: boolean;
  look: Look;
  mode: ThemeMode;
  lang: Lang;
};

const indent = (code: string, spaces: number) => code.replace(/\n/g, `\n${' '.repeat(spaces)}`);

const getEditorProps = ({ settings, component, isFormField, look, lang }: JsxCodeOptions) => {
  if (component === 'TextEditorReadOnly') return ['value={value}'];

  if (component === 'TiptapParser') {
    return ['content={value}', ...(look.skin === 'origin' ? [] : ['containerClassName="tiptap"'])];
  }

  const hasMentions = (settings.toolbar ?? DEFAULT_TOOLS).includes('mention');

  return [
    ...(isFormField ? ['{...field}'] : ['value={value}', 'onChange={setValue}']),
    ...Object.entries(settings).map(toJsxProp),
    ...(isFormField ? ['error={fieldState.error?.message}'] : []),
    ...(hasMentions ? ['mentions={users}', 'user={currentUser}'] : []),
    ...(lang === 'fr' ? ['labels={frenchLabels}'] : []),
    ...getClassProps(settings, look.skin),
  ];
};

/** The code that gives the editor on the stage. */
export const getJsxCode = (options: JsxCodeOptions) => {
  const { settings, component, isFormField, look: { skin }, look, mode } = options;
  const isEditable = component === 'TextEditor';
  const editor = `<${component}\n    ${getEditorProps(options).join('\n    ')}\n  />`;
  let content = editor;

  if (isFormField) {
    content = `<Controller
    name="content"
    control={control}
    render={({ field, fieldState }) => (
      ${indent(editor, 4)}
    )}
  />`;
  } else if (!isEditable && skin !== 'origin') {
    // the components that only read have no class props: the skin needs a parent
    content = `<div className="${skin}">\n    ${indent(editor, 2)}\n  </div>`;
  }

  const imports = [
    "import { createTheme, ThemeProvider } from '@mui/material/styles';",
    component === 'TiptapParser'
      ? "import TiptapParser from 'tiptap-parser';"
      : `import { ${component} } from 'mui-tiptap-editor';`,
    ...(isFormField ? ["import { Controller, useForm } from 'react-hook-form';"] : []),
    ...(skin === 'origin' ? [] : [`import './${skin}.css';`]),
    ...(settings.icons && isEditable ? ["import { icons } from './icons';"] : []),
    ...(settings.uploadFileOptions?.uploadFile ? ["import { uploadFile } from './api';"] : []),
  ];
  const form = isFormField ? '\n\nconst { control } = useForm();' : '';

  return `${imports.join('\n')}\n\n${getThemeCode(look, mode)}${form}\n
<ThemeProvider theme={theme}>\n  ${content}\n</ThemeProvider>`;
};

/** One block per line, and the pictures cut short. */
export const getHtmlCode = (html: string) =>
  (html || '<p></p>')
    .replace(/(<\/(p|h\d|ul|ol|li|blockquote|table|tr|pre|div)>)(?=<)/g, '$1\n')
    .replace(/base64,[\w+/=]{60,}/g, 'base64,…');

/** Splits some code into comments, strings, tags and the rest. */
export const tokenizeCode = (code: string): CodeToken[] => {
  const pattern = /(\/\*[\s\S]*?\*\/)|('[^\n]*?'|"[^\n]*?")|(<\/?[A-Za-z]\w*|\/?>)/g;
  const tokens: CodeToken[] = [];
  let end = 0;

  for (const match of code.matchAll(pattern)) {
    const [text, comment, string] = match;

    if (match.index > end) tokens.push({ text: code.slice(end, match.index) });
    tokens.push({ text, kind: comment ? 'c' : string ? 's' : 't' });
    end = match.index + text.length;
  }

  return end < code.length ? [...tokens, { text: code.slice(end) }] : tokens;
};

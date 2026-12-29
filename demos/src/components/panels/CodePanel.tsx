import { useMemo, useRef, useState } from 'react';

import { useLocale } from '../../hooks/useLocale';
import { getHtmlCode, getJsxCode, tokenizeCode } from '../../utils/code.utils';
import { getSkinCss } from '../../utils/skin.utils';

import type {
  CodeTab, EditorComponent, EditorSettings, Look, ThemeMode,
} from '../../types/demo.type';

const CODE_TABS: CodeTab[] = ['jsx', 'css', 'html'];

type Props = {
  isOpen: boolean;
  settings: EditorSettings;
  content: string;
  look: Look;
  mode: ThemeMode;
  component: EditorComponent;
  /** if true, the code shows the editor as a field of React Hook Form */
  isFormField: boolean;
  onToast: (message: string) => void;
};

const CodePanel = ({
  isOpen, settings, content, look, mode, component, isFormField, onToast,
}: Props) => {
  const { lang, messages } = useLocale();
  const [tab, setTab] = useState<CodeTab>('jsx');
  const codeRef = useRef<HTMLPreElement>(null);

  const code = useMemo(() => {
    if (!isOpen) return '';
    if (tab === 'css') return getSkinCss(look.skin) || messages.code.noStyles;
    if (tab === 'html') return getHtmlCode(content);

    return getJsxCode({ settings, component, isFormField, look, mode, lang });
  }, [isOpen, tab, content, settings, component, isFormField, look, mode, lang, messages]);

  const handleTabChange = (value: CodeTab) => {
    setTab(value);
    codeRef.current?.scrollTo(0, 0);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      onToast(messages.code.copied);
    } catch {
      window.getSelection()?.selectAllChildren(codeRef.current!);
      onToast(messages.code.copyRefused);
    }
  };

  return (
    <div className={`pane${isOpen ? ' cur' : ''}`}>
      <div className="codebar">
        <span className="seg">
          {CODE_TABS.map((value) => (
            <button
              key={value}
              aria-pressed={value === tab}
              className={`btn${value === tab ? ' on' : ''}`}
              type="button"
              onClick={() => handleTabChange(value)}
            >
              {value.toUpperCase()}
            </button>
          ))}
        </span>
        <button className="btn" type="button" onClick={handleCopy}>{messages.code.copy}</button>
      </div>
      <pre ref={codeRef} className="code" tabIndex={0}>
        {tokenizeCode(code).map(({ text, kind }, index) => (
          kind ? <span key={index} className={kind}>{text}</span> : text
        ))}
      </pre>
    </div>
  );
};

export default CodePanel;

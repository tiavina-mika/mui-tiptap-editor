import { useEffect, useState } from 'react';

import { ASYNC_VALUE_DELAY } from '../../constants/demo/demo.constants';
import { useLocale } from '../../hooks/useLocale';

import type { RenderEditor } from '../../types/demo.type';

type Props = {
  content: string;
  renderEditor: RenderEditor;
};

/** The editor is there before its value, as when the text comes from an API. */
const AsyncScene = ({ content, renderEditor }: Props) => {
  const { messages: { async } } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), ASYNC_VALUE_DELAY);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <p className="sub" role="status">{isLoaded ? async.loaded : async.loading}</p>
      <div>{renderEditor({ content: isLoaded ? content : '' })}</div>
    </>
  );
};

export default AsyncScene;

import { useCallback, useEffect, useRef, useState } from 'react';

import { TOAST_DURATION } from '../constants/demo/demo.constants';

export const useToast = () => {
  const [toast, setToast] = useState({ message: '', isVisible: false });
  const timer = useRef<number>(undefined);

  const showToast = useCallback((message: string) => {
    setToast({ message, isVisible: true });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => setToast((current) => ({ ...current, isVisible: false })),
      TOAST_DURATION,
    );
  }, []);

  // the editor gives its messages, such as a refused file, with `window.alert`
  useEffect(() => {
    const { alert } = window;

    window.alert = (message?: unknown) => showToast(String(message ?? ''));

    return () => {
      window.alert = alert;
      window.clearTimeout(timer.current);
    };
  }, [showToast]);

  return { toast, showToast };
};

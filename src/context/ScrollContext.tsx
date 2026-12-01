import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

type ScrollListener = () => void;

interface ScrollContextValue {
  subscribe: (listener: ScrollListener) => () => void;
  notifyScroll: (scrollY?: number) => void;
  hasScrolled: boolean;
}

const ScrollContext = createContext<ScrollContextValue>({
  subscribe: () => () => {},
  notifyScroll: () => {},
  hasScrolled: false,
});

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const listenersRef = useRef<Set<ScrollListener>>(new Set());
  const [hasScrolled, setHasScrolled] = useState(false);
  const hasScrolledRef = useRef(false);

  const subscribe = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const notifyScroll = useCallback((scrollY = 0) => {
    if (!hasScrolledRef.current && scrollY > 12) {
      hasScrolledRef.current = true;
      setHasScrolled(true);
    }
    listenersRef.current.forEach((listener) => listener());
  }, []);

  return (
    <ScrollContext.Provider value={{ subscribe, notifyScroll, hasScrolled }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollNotifier() {
  return useContext(ScrollContext);
}

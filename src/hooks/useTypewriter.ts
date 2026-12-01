import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

function prefersReducedMotion(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Animated typewriter hook cycling cleanly through role strings.
 */
export function useTypewriter(
  words: readonly string[],
  {
    typeSpeed = 68,
    deleteSpeed = 38,
    pauseAfterType = 1550,
    pauseAfterDelete = 320,
  } = {}
): string {
  const reducedMotion = prefersReducedMotion();
  const [text, setText] = useState(words[0] ?? '');
  const stateRef = useRef({
    wordIndex: 0,
    charIndex: 0,
    isDeleting: false,
  });

  const wordsKey = words.join('|||');

  useEffect(() => {
    if (reducedMotion || words.length === 0) {
      setText(words[0] ?? '');
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    stateRef.current = { wordIndex: 0, charIndex: 0, isDeleting: false };
    setText('');

    const tick = () => {
      const { wordIndex, charIndex, isDeleting } = stateRef.current;
      const currentWord = words[wordIndex % words.length] ?? '';

      if (!isDeleting) {
        const nextCharIndex = charIndex + 1;
        setText(currentWord.slice(0, nextCharIndex));
        stateRef.current.charIndex = nextCharIndex;

        if (nextCharIndex >= currentWord.length) {
          stateRef.current.isDeleting = true;
          timeoutId = setTimeout(tick, pauseAfterType);
        } else {
          timeoutId = setTimeout(tick, typeSpeed);
        }
      } else {
        const nextCharIndex = charIndex - 1;
        setText(currentWord.slice(0, Math.max(0, nextCharIndex)));
        stateRef.current.charIndex = nextCharIndex;

        if (nextCharIndex <= 0) {
          stateRef.current.isDeleting = false;
          stateRef.current.wordIndex = (wordIndex + 1) % words.length;
          timeoutId = setTimeout(tick, pauseAfterDelete);
        } else {
          timeoutId = setTimeout(tick, deleteSpeed);
        }
      }
    };

    timeoutId = setTimeout(tick, typeSpeed);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [wordsKey, typeSpeed, deleteSpeed, pauseAfterType, pauseAfterDelete, reducedMotion, words]);

  if (reducedMotion) {
    return words[0] ?? '';
  }

  return text;
}

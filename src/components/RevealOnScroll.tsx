import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleProp, View, ViewStyle } from 'react-native';
import { useScrollNotifier } from '../context/ScrollContext';

export type RevealVariant = 'fade-up' | 'slide-left' | 'slide-right' | 'zoom-in' | 'fade';

interface RevealOnScrollProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  distance?: number;
  style?: StyleProp<ViewStyle>;
  onReveal?: () => void;
  immediate?: boolean;
  requireScroll?: boolean;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

function prefersReducedMotion(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function RevealOnScroll({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 540,
  distance = 28,
  style,
  onReveal,
  immediate = false,
  requireScroll = false,
}: RevealOnScrollProps) {
  const reducedMotion = prefersReducedMotion();
  const initialRevealed = reducedMotion && !requireScroll;
  const [revealed, setRevealed] = useState(initialRevealed);
  const progress = useRef(new Animated.Value(initialRevealed ? 1 : 0)).current;
  const hostRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const revealedRef = useRef(initialRevealed);
  const { subscribe, hasScrolled } = useScrollNotifier();
  const hasScrolledRef = useRef(hasScrolled);
  hasScrolledRef.current = hasScrolled;

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    onReveal?.();

    Animated.timing(progress, {
      toValue: 1,
      duration: reducedMotion ? 120 : duration,
      delay: reducedMotion ? 0 : delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  }, [delay, duration, onReveal, progress, reducedMotion]);

  useEffect(() => {
    if (reducedMotion && !requireScroll) {
      revealedRef.current = true;
      setRevealed(true);
      progress.setValue(1);
      return;
    }

    if (immediate) {
      const id = setTimeout(triggerReveal, 30);
      return () => clearTimeout(id);
    }

    if (Platform.OS !== 'web') {
      const id = setTimeout(triggerReveal, 80);
      return () => clearTimeout(id);
    }

    const el = hostRef.current as unknown as HTMLElement | null;
    if (!el || typeof window === 'undefined') {
      triggerReveal();
      return;
    }

    const canTriggerByScroll = () => !requireScroll || hasScrolledRef.current;

    const checkVisibility = () => {
      if (revealedRef.current) return;
      if (!canTriggerByScroll()) return;
      if (typeof el.getBoundingClientRect !== 'function') return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= viewportHeight * 0.92 && rect.bottom >= -40) {
        triggerReveal();
      }
    };

    const rafId = window.requestAnimationFrame(checkVisibility);
    const safetyTimer = setTimeout(checkVisibility, 65);

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (
              canTriggerByScroll() &&
              (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.92)
            ) {
              triggerReveal();
              observer?.disconnect();
              break;
            }
          }
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -30px 0px',
        }
      );
      observer.observe(el);
    }

    const unsubscribeScroll = subscribe(checkVisibility);
    window.addEventListener('resize', checkVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearTimeout(safetyTimer);
      observer?.disconnect();
      unsubscribeScroll();
      window.removeEventListener('resize', checkVisibility);
    };
  }, [hasScrolled, immediate, progress, reducedMotion, requireScroll, subscribe, triggerReveal]);

  const opacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const animatedTransforms: Record<string, Animated.AnimatedInterpolation<number>>[] = [];

  if (!reducedMotion) {
    if (variant === 'fade-up') {
      animatedTransforms.push({
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [distance, 0],
        }),
      });
      animatedTransforms.push({
        scale: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0.97, 1],
        }),
      });
    } else if (variant === 'slide-left') {
      animatedTransforms.push({
        translateX: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [-distance, 0],
        }),
      });
    } else if (variant === 'slide-right') {
      animatedTransforms.push({
        translateX: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [distance, 0],
        }),
      });
    } else if (variant === 'zoom-in') {
      animatedTransforms.push({
        scale: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0.9, 1],
        }),
      });
    }
  }

  return (
    <View ref={hostRef} style={style}>
      <Animated.View
        style={{
          opacity,
          transform: animatedTransforms,
        }}
        pointerEvents={revealed ? 'auto' : 'box-none'}
      >
        {children}
      </Animated.View>
    </View>
  );
}

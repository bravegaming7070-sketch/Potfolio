import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleProp, View, ViewStyle } from 'react-native';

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

// Shared singleton IntersectionObserver on web to avoid creating 25+ observers or scroll reflows
type ObserverCallback = (inView: boolean) => void;
const observerCallbacks = new WeakMap<Element, ObserverCallback>();
let sharedObserver: IntersectionObserver | null = null;
let sharedObserverReady = false;
let userHasScrolledWeb = false;

if (Platform.OS === 'web' && typeof window !== 'undefined') {
  const markScrolled = () => {
    if (window.scrollY > 12) {
      userHasScrolledWeb = true;
    }
  };
  window.addEventListener('scroll', markScrolled, { passive: true });
}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return null;
  if (!sharedObserverReady) {
    sharedObserverReady = true;
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.94) {
            const cb = observerCallbacks.get(entry.target);
            cb?.(true);
          }
        }
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -24px 0px',
      }
    );
  }
  return sharedObserver;
}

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
  duration = 500,
  distance = 24,
  style,
  onReveal,
  immediate = false,
  requireScroll = false,
}: RevealOnScrollProps) {
  const reducedMotion = prefersReducedMotion();
  const initialRevealed = reducedMotion && !requireScroll;
  const [revealed, setRevealed] = useState(initialRevealed);
  const revealedRef = useRef(initialRevealed);
  const progress = useRef(new Animated.Value(initialRevealed ? 1 : 0)).current;
  const hostRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    onRevealRef.current?.();

    if (Platform.OS !== 'web') {
      Animated.timing(progress, {
        toValue: 1,
        duration: reducedMotion ? 120 : duration,
        delay: reducedMotion ? 0 : delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }).start();
    }
  }, [delay, duration, progress, reducedMotion]);

  useEffect(() => {
    if (reducedMotion && !requireScroll) {
      triggerReveal();
      return;
    }

    if (immediate) {
      const id = setTimeout(triggerReveal, 20);
      return () => clearTimeout(id);
    }

    if (Platform.OS !== 'web') {
      const id = setTimeout(triggerReveal, 80);
      return () => clearTimeout(id);
    }

    const el = hostRef.current as unknown as Element | null;
    if (!el || typeof window === 'undefined') {
      triggerReveal();
      return;
    }

    const checkAndTrigger = () => {
      if (revealedRef.current) return;
      if (requireScroll && !userHasScrolledWeb && window.scrollY <= 12) return;
      if (typeof el.getBoundingClientRect !== 'function') return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh * 0.94 && rect.bottom >= -40) {
        triggerReveal();
        observerCallbacks.delete(el);
        sharedObserver?.unobserve(el);
      }
    };

    const obs = getSharedObserver();
    if (obs) {
      observerCallbacks.set(el, () => {
        if (requireScroll && !userHasScrolledWeb && window.scrollY <= 12) return;
        triggerReveal();
        observerCallbacks.delete(el);
        obs.unobserve(el);
      });
      obs.observe(el);
    }

    // Immediate mount check (skipped when requireScroll && not yet scrolled)
    const rafId = window.requestAnimationFrame(checkAndTrigger);

    let onScrollForRequired: (() => void) | null = null;
    if (requireScroll) {
      onScrollForRequired = () => {
        if (window.scrollY > 12) {
          userHasScrolledWeb = true;
          checkAndTrigger();
        }
      };
      window.addEventListener('scroll', onScrollForRequired, { passive: true });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observerCallbacks.delete(el);
      obs?.unobserve(el);
      if (onScrollForRequired) {
        window.removeEventListener('scroll', onScrollForRequired);
      }
    };
  }, [immediate, reducedMotion, requireScroll, triggerReveal]);

  if (Platform.OS === 'web') {
    const webStyle =
      delay > 0 && !reducedMotion
        ? ({ transitionDelay: `${Math.min(delay, 220)}ms` } as unknown as ViewStyle)
        : undefined;

    return (
      <View
        ref={hostRef}
        dataSet={{
          reveal: variant,
          visible: revealed ? 'true' : 'false',
        }}
        style={[style, webStyle]}
        pointerEvents={revealed ? 'auto' : 'box-none'}
      >
        {children}
      </View>
    );
  }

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
          outputRange: [0.92, 1],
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

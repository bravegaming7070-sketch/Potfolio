import { Platform } from 'react-native';

const STYLE_TAG_ID = 'idk-web-perf-styles';

const WEB_PERFORMANCE_CSS = `
/* Unlock native document scrolling on web for smooth Android/iOS touch momentum */
html {
  height: auto !important;
  min-height: 100%;
  overflow-x: clip !important;
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  height: auto !important;
  min-height: 100%;
  overflow-x: clip !important;
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: auto;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}

#root {
  display: flex;
  flex-direction: column;
  height: auto !important;
  min-height: 100dvh;
  flex: 1 0 auto !important;
}

/* GPU-composited scroll reveals (off JS main thread) */
[data-reveal] {
  opacity: 0;
  will-change: opacity, transform;
  transition-property: opacity, transform;
  transition-duration: 440ms;
  transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
}

[data-reveal="fade-up"] {
  transform: translate3d(0, 20px, 0);
}

[data-reveal="slide-left"] {
  transform: translate3d(-22px, 0, 0);
}

[data-reveal="slide-right"] {
  transform: translate3d(22px, 0, 0);
}

[data-reveal="zoom-in"] {
  transform: scale3d(0.94, 0.94, 1);
}

[data-reveal="fade"] {
  transform: none;
}

[data-reveal][data-visible="true"] {
  opacity: 1 !important;
  transform: translate3d(0, 0, 0) scale3d(1, 1, 1) !important;
}

/* Hover lift & left accent stripe ONLY on devices with fine pointer (desktop mouse) */
@media (hover: hover) and (pointer: fine) {
  [data-hover-card="true"] {
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
                border-color 200ms ease,
                box-shadow 200ms ease;
    will-change: transform;
  }

  [data-hover-card="true"]:hover {
    transform: translate3d(0, -4px, 0);
    border-color: var(--idk-accent, #3B82F6) !important;
  }

  [data-hover-card="true"]:hover [data-card-stripe="true"] {
    opacity: 1 !important;
  }

  [data-action-btn="true"] {
    transition: transform 170ms cubic-bezier(0.22, 1, 0.36, 1),
                background-color 170ms ease,
                box-shadow 170ms ease;
  }

  [data-action-btn="true"]:hover {
    transform: translate3d(0, -2px, 0);
  }
}

[data-action-btn="true"]:active {
  transform: scale3d(0.97, 0.97, 1);
}

/* GPU CSS keyframe ambient animations (zero JS rAF overhead) */
@keyframes idkSpin {
  to { transform: rotate(360deg); }
}

@keyframes idkFloatA {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -7px, 0); }
}

@keyframes idkFloatB {
  0%, 100% { transform: translate3d(0, -7px, 0); }
  50% { transform: translate3d(0, 0, 0); }
}

@keyframes idkCueBounce {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, 5px, 0); }
}

@keyframes idkCursorBlink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

@keyframes idkTimelinePulse {
  0% { transform: scale3d(1, 1, 1); opacity: 0.55; }
  100% { transform: scale3d(1.5, 1.5, 1); opacity: 0; }
}

[data-anim="spin"] {
  animation: idkSpin 850ms linear infinite;
}

[data-anim="float-a"] {
  animation: idkFloatA 4.8s ease-in-out infinite;
}

[data-anim="float-b"] {
  animation: idkFloatB 4.8s ease-in-out infinite;
}

[data-anim="cue-bounce"] {
  animation: idkCueBounce 1.8s ease-in-out infinite;
}

[data-anim="cursor-blink"] {
  animation: idkCursorBlink 1s step-end infinite;
}

[data-anim="timeline-pulse"] {
  animation: idkTimelinePulse 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

/* Disable expensive backdrop-filter blur on touch/mobile GPUs for smooth 60fps scrolling */
@media (pointer: coarse), (max-width: 919px) {
  [data-glass="true"] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto !important;
  }
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  [data-anim] {
    animation: none !important;
  }
}
`;

export function injectWebPerformanceStyles() {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  if (document.getElementById(STYLE_TAG_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_TAG_ID;
  style.textContent = WEB_PERFORMANCE_CSS;
  document.head.appendChild(style);
}

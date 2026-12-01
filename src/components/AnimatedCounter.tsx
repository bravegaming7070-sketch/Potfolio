import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
} from 'react-native';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  active: boolean;
  delay?: number;
  duration?: number;
  replayKey?: number;
  style?: StyleProp<TextStyle>;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';
const ZERO_REEL_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const REEL_ITEM_HEIGHT = 36;

export function AnimatedCounter({
  target,
  suffix = '',
  active,
  delay = 320,
  duration = 1450,
  replayKey = 0,
  style,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const reelAnim = useRef(new Animated.Value(0)).current;
  const popAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active) return;

    setDisplayValue(0);
    reelAnim.setValue(0);
    popAnim.setValue(1);
    slideAnim.setValue(0);

    let rafId: number | null = null;
    let frameTimeoutId: ReturnType<typeof setTimeout> | null = null;

    const startTimeout = setTimeout(() => {
      if (target === 0) {
        // Spin vertical odometer reel 0 -> 1..9 -> 0 so zero visibly rolls too
        Animated.sequence([
          Animated.timing(reelAnim, {
            toValue: -(ZERO_REEL_DIGITS.length - 1) * REEL_ITEM_HEIGHT,
            duration: duration * 0.9,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          Animated.sequence([
            Animated.timing(popAnim, {
              toValue: 1.09,
              duration: 140,
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
            Animated.spring(popAnim, {
              toValue: 1,
              friction: 6,
              tension: 160,
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
          ]),
        ]).start();
        return;
      }

      // Vertical roll-in nudge as numbers start climbing
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 380,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }).start();

      const startTime = Date.now();
      let lastVal = -1;

      const step = () => {
        const elapsed = Date.now() - startTime;
        const t = Math.min(1, elapsed / duration);
        // Smooth ease-out curve so final digits visibly decelerate as they land
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * target);

        if (current !== lastVal) {
          lastVal = current;
          setDisplayValue(current);
        }

        if (t < 1) {
          if (typeof requestAnimationFrame === 'function') {
            rafId = requestAnimationFrame(step);
          } else {
            frameTimeoutId = setTimeout(step, 16);
          }
        } else {
          setDisplayValue(target);
          Animated.sequence([
            Animated.timing(popAnim, {
              toValue: 1.09,
              duration: 130,
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
            Animated.spring(popAnim, {
              toValue: 1,
              friction: 6,
              tension: 160,
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
          ]).start();
        }
      };

      step();
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      if (rafId !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(rafId);
      }
      if (frameTimeoutId !== null) {
        clearTimeout(frameTimeoutId);
      }
    };
  }, [active, delay, duration, popAnim, reelAnim, replayKey, slideAnim, target]);

  if (target === 0) {
    return (
      <Animated.View style={[styles.row, { transform: [{ scale: popAnim }] }]}>
        <View style={styles.reelViewport}>
          <Animated.View style={{ transform: [{ translateY: reelAnim }] }}>
            {ZERO_REEL_DIGITS.map((digit, index) => (
              <View key={`${digit}-${index}`} style={styles.reelCell}>
                <Text style={[style, styles.tabularText, styles.reelDigit]}>{digit}</Text>
              </View>
            ))}
          </Animated.View>
        </View>
        {suffix ? <Text style={[style, styles.tabularText]}>{suffix}</Text> : null}
      </Animated.View>
    );
  }

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [8, 0],
  });

  return (
    <Animated.View
      style={{
        transform: [{ translateY }, { scale: popAnim }],
      }}
    >
      <Text style={[style, styles.tabularText]}>
        {displayValue}
        {suffix}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reelViewport: {
    height: REEL_ITEM_HEIGHT,
    overflow: 'hidden',
  },
  reelCell: {
    height: REEL_ITEM_HEIGHT,
    justifyContent: 'center',
  },
  reelDigit: {
    lineHeight: REEL_ITEM_HEIGHT,
    marginBottom: 0,
  },
  tabularText: {
    fontVariant: ['tabular-nums'],
  },
});

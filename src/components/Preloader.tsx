import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  ImageStyle,
  Platform,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { AVATAR_SOURCE, PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

function prefersReducedMotion(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Preloader() {
  const { colors } = useTheme();
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);
  const spinAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    const spinLoop =
      Platform.OS !== 'web' && !reducedMotion
        ? Animated.loop(
            Animated.timing(spinAnim, {
              toValue: 1,
              duration: 900,
              easing: Easing.linear,
              useNativeDriver: USE_NATIVE_DRIVER,
            })
          )
        : null;
    spinLoop?.start();

    const dismissTimer = setTimeout(
      () => {
        setFading(true);
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: reducedMotion ? 100 : 240,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: USE_NATIVE_DRIVER,
        }).start(() => setDone(true));
      },
      reducedMotion ? 80 : 240
    );

    return () => {
      clearTimeout(dismissTimer);
      spinLoop?.stop();
    };
  }, [fadeAnim, reducedMotion, spinAnim]);

  if (done) return null;

  const rotate = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      pointerEvents={fading ? 'none' : 'auto'}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading portfolio"
      style={[
        styles.overlay,
        Platform.OS === 'web' ? ({ position: 'fixed' } as unknown as ViewStyle) : undefined,
        {
          opacity: fadeAnim,
          backgroundColor: colors.canvas,
        },
      ]}
    >
      <View style={styles.content}>
        <View style={styles.spinnerBox}>
          {Platform.OS === 'web' ? (
            <View
              dataSet={{ anim: 'spin' }}
              style={[
                styles.ring,
                {
                  borderColor: colors.borderLight,
                  borderTopColor: colors.bluePrimary,
                },
              ]}
            />
          ) : (
            <Animated.View
              style={[
                styles.ring,
                {
                  borderColor: colors.borderLight,
                  borderTopColor: colors.bluePrimary,
                  transform: [{ rotate }],
                },
              ]}
            />
          )}
          <View style={[styles.avatarInner, { borderColor: colors.borderMedium }]}>
            <Image
              source={AVATAR_SOURCE}
              style={[
                styles.avatarImg,
                Platform.OS === 'web'
                  ? ({ imageRendering: 'pixelated' } as unknown as ImageStyle)
                  : undefined,
              ]}
            />
          </View>
        </View>
        <Text style={[styles.handleText, { color: colors.textPrimary }]}>{PROFILE.handle}</Text>
        <Text style={[styles.loadingLabel, { color: colors.textMuted }]}>Loading portfolio…</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1000,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    gap: 10,
  },
  spinnerBox: {
    width: 82,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 41,
    borderWidth: 3,
  },
  avatarInner: {
    width: 60,
    height: 60,
    borderRadius: 16,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  handleText: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.3,
    marginTop: 4,
  },
  loadingLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
});

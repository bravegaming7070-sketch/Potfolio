import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './ThemeContext';

interface ToastContextValue {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  const [message, setMessage] = useState<string | null>(null);
  const anim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (text: string) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setMessage(text);
      anim.setValue(0);
      Animated.spring(anim, {
        toValue: 1,
        friction: 8,
        tension: 150,
        useNativeDriver: USE_NATIVE_DRIVER,
      }).start();

      timerRef.current = setTimeout(() => {
        Animated.timing(anim, {
          toValue: 0,
          duration: 220,
          useNativeDriver: USE_NATIVE_DRIVER,
        }).start(({ finished }) => {
          if (finished) setMessage(null);
        });
      }, 2200);
    },
    [anim]
  );

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [18, 0],
  });

  return (
    <ToastContext.Provider value={{ showToast }}>
      <View style={styles.root}>
        {children}
        {message ? (
          <View
            style={[
              styles.overlay,
              Platform.OS === 'web' ? ({ position: 'fixed' } as unknown as ViewStyle) : undefined,
            ]}
            pointerEvents="none"
          >
            <Animated.View
              style={[
                styles.toast,
                colors.shadowCardHover,
                {
                  opacity: anim,
                  transform: [{ translateY }],
                  backgroundColor: colors.cardBg,
                  borderColor: colors.emeraldBorder,
                },
              ]}
            >
              <Ionicons name="checkmark-circle" size={18} color={colors.emeraldDot} />
              <Text style={[styles.toastText, { color: colors.textPrimary }]}>{message}</Text>
            </Animated.View>
          </View>
        ) : null}
      </View>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 24,
    alignItems: 'center',
    zIndex: 99,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  toastText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
});

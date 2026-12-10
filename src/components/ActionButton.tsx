import React, { useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'emerald';
  iconName?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function ActionButton({
  label,
  onPress,
  variant = 'primary',
  iconName,
  style,
  compact = false,
}: ActionButtonProps) {
  const { colors } = useTheme();
  const [hovered, setHovered] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const getColors = () => {
    if (variant === 'emerald') {
      return {
        bg: hovered ? '#059669' : '#10B981',
        border: '#059669',
        text: '#FFFFFF',
      };
    }
    if (variant === 'secondary') {
      return {
        bg: hovered ? colors.buttonSecondaryHover : colors.buttonSecondaryBg,
        border: colors.buttonSecondaryBorder,
        text: colors.buttonSecondaryText,
      };
    }
    return {
      bg: hovered ? colors.buttonPrimaryHover : colors.buttonPrimary,
      border: hovered ? colors.buttonPrimaryHover : colors.buttonPrimary,
      text: colors.buttonText,
    };
  };

  const palette = getColors();

  if (Platform.OS === 'web') {
    return (
      <View style={style}>
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={label}
          dataSet={{ actionBtn: 'true' }}
          onHoverIn={() => setHovered(true)}
          onHoverOut={() => setHovered(false)}
          style={[
            styles.base,
            compact ? styles.compact : styles.regular,
            variant === 'primary' ? SHADOWS.buttonPrimary : undefined,
            {
              backgroundColor: palette.bg,
              borderColor: palette.border,
            },
            ({ cursor: 'pointer' } as unknown as ViewStyle),
          ]}
        >
          <View style={styles.innerRow}>
            {iconName ? (
              <Ionicons name={iconName} size={compact ? 16 : 18} color={palette.text} />
            ) : null}
            <Text
              numberOfLines={1}
              style={[
                styles.label,
                compact ? styles.labelCompact : undefined,
                { color: palette.text },
              ]}
            >
              {label}
            </Text>
          </View>
        </Pressable>
      </View>
    );
  }

  const animateScale = (toValue: number) => {
    Animated.spring(scaleAnim, {
      toValue,
      friction: 7,
      tension: 180,
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  };

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        onPressIn={() => animateScale(0.96)}
        onPressOut={() => animateScale(1)}
        style={[
          styles.base,
          compact ? styles.compact : styles.regular,
          variant === 'primary' ? SHADOWS.buttonPrimary : undefined,
          {
            backgroundColor: palette.bg,
            borderColor: palette.border,
          },
        ]}
      >
        <View style={styles.innerRow}>
          {iconName ? (
            <Ionicons name={iconName} size={compact ? 16 : 18} color={palette.text} />
          ) : null}
          <Text
            numberOfLines={1}
            style={[
              styles.label,
              compact ? styles.labelCompact : undefined,
              { color: palette.text },
            ]}
          >
            {label}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  regular: {
    paddingVertical: 13,
    paddingHorizontal: 22,
  },
  compact: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  innerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  labelCompact: {
    fontSize: 13.5,
  },
});

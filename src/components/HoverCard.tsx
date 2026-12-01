import React, { useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';

interface HoverCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  highlightBorder?: string;
  onPress?: () => void;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function HoverCard({
  children,
  style,
  highlightBorder,
  onPress,
}: HoverCardProps) {
  const { colors } = useTheme();
  const [hovered, setHovered] = useState(false);
  const liftAnim = useRef(new Animated.Value(0)).current;

  const handleHover = (isHovering: boolean) => {
    setHovered(isHovering);
    Animated.spring(liftAnim, {
      toValue: isHovering ? 1 : 0,
      friction: 8,
      tension: 160,
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  };

  const translateY = liftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -5],
  });

  const scale = liftAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.008],
  });

  const resolvedBorder = highlightBorder ?? colors.bluePrimary;

  const cardStyles = [
    SHADOWS.card,
    hovered ? SHADOWS.cardHover : undefined,
    styles.overflowGuard,
    style,
    hovered ? { borderColor: resolvedBorder } : undefined,
    Platform.OS === 'web'
      ? ({
          cursor: onPress ? 'pointer' : 'default',
          transitionProperty: 'border-color, box-shadow',
          transitionDuration: '200ms',
        } as unknown as ViewStyle)
      : undefined,
  ];

  // Signature left-edge accent stripe (from Sir_portfolio Material Card)
  const accentStripe = (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.accentStripe,
        {
          backgroundColor: resolvedBorder,
          opacity: liftAnim,
        },
      ]}
    />
  );

  if (!onPress) {
    const webHoverProps =
      Platform.OS === 'web'
        ? ({
            onMouseEnter: () => handleHover(true),
            onMouseLeave: () => handleHover(false),
          } as Record<string, unknown>)
        : {};

    return (
      <Animated.View style={{ transform: [{ translateY }, { scale }] }}>
        <View style={cardStyles} {...webHoverProps}>
          {accentStripe}
          {children}
        </View>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={{ transform: [{ translateY }, { scale }] }}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        onHoverIn={() => handleHover(true)}
        onHoverOut={() => handleHover(false)}
        style={cardStyles}
      >
        {accentStripe}
        {children}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overflowGuard: {
    overflow: 'hidden',
    position: 'relative',
  },
  accentStripe: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 3.5,
    zIndex: 10,
  },
});

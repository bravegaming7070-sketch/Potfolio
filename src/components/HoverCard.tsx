import React, { useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface HoverCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function HoverCard({ children, style, onPress }: HoverCardProps) {
  const { colors } = useTheme();
  const [hovered, setHovered] = useState(false);
  const liftAnim = useRef(new Animated.Value(0)).current;

  if (Platform.OS === 'web') {
    const webStyle = [
      colors.shadowCard,
      styles.baseCard,
      {
        backgroundColor: colors.cardBg,
        borderColor: colors.borderLight,
      },
      style,
      ({
        cursor: onPress ? 'pointer' : 'default',
        '--idk-accent': colors.bluePrimary,
      } as unknown as ViewStyle),
    ];

    const stripe = (
      <View
        pointerEvents="none"
        dataSet={{ cardStripe: 'true' }}
        style={[
          styles.accentStripe,
          styles.webStripeHidden,
          { backgroundColor: colors.bluePrimary },
        ]}
      />
    );

    if (!onPress) {
      return (
        <View dataSet={{ hoverCard: 'true' }} style={webStyle}>
          {stripe}
          {children}
        </View>
      );
    }

    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        dataSet={{ hoverCard: 'true' }}
        style={webStyle}
      >
        {stripe}
        {children}
      </Pressable>
    );
  }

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

  const cardStyles = [
    colors.shadowCard,
    hovered ? colors.shadowCardHover : undefined,
    styles.baseCard,
    {
      backgroundColor: colors.cardBg,
      borderColor: hovered ? colors.bluePrimary : colors.borderLight,
    },
    style,
    hovered ? { borderColor: colors.bluePrimary } : undefined,
  ];

  const accentStripe = (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.accentStripe,
        {
          backgroundColor: colors.bluePrimary,
          opacity: liftAnim,
        },
      ]}
    />
  );

  if (!onPress) {
    return <View style={cardStyles}>{children}</View>;
  }

  return (
    <Animated.View style={{ transform: [{ translateY }] }}>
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
  baseCard: {
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1.5,
  },
  accentStripe: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 3.5,
    zIndex: 10,
  },
  webStripeHidden: {
    opacity: 0,
  },
});

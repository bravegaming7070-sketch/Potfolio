import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  ImageStyle,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AVATAR_SOURCE, NAV_ITEMS, PROFILE, SectionId } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from './ActionButton';

interface NavbarProps {
  activeSection: SectionId;
  scrollProgress: number;
  onNavigate: (sectionId: SectionId) => void;
  onScrollTop: () => void;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function Navbar({
  activeSection,
  scrollProgress,
  onNavigate,
  onScrollTop,
}: NavbarProps) {
  const { colors, isDark, toggleTheme } = useTheme();
  const { width } = useWindowDimensions();
  const isCompact = width < 920;
  const [menuOpen, setMenuOpen] = useState(false);

  const pulseAnim = useRef(new Animated.Value(0.6)).current;
  const auroraAnim = useRef(new Animated.Value(0)).current;
  const isScrolled = scrollProgress > 0.008;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.45,
          duration: 1100,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    const auroraLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(auroraAnim, {
          toValue: 1,
          duration: 2400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(auroraAnim, {
          toValue: 0,
          duration: 2400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    pulseLoop.start();
    auroraLoop.start();
    return () => {
      pulseLoop.stop();
      auroraLoop.stop();
    };
  }, [auroraAnim, pulseAnim]);

  const handleLinkPress = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const auroraTranslateX = auroraAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-140, 140],
  });

  return (
    <View
      style={[
        styles.wrapper,
        isScrolled ? SHADOWS.navbar : undefined,
        {
          backgroundColor: colors.navbarBg,
          borderBottomColor: isScrolled ? colors.borderLight : 'transparent',
        },
        Platform.OS === 'web'
          ? ({
              backdropFilter: 'blur(18px) saturate(1.6)',
              WebkitBackdropFilter: 'blur(18px) saturate(1.6)',
            } as unknown as ViewStyle)
          : undefined,
      ]}
    >
      {/* Top Scroll Progress Bar */}
      <View style={[styles.progressTrack, { backgroundColor: colors.surfaceTint }]}>
        <View
          style={[
            styles.progressFill,
            {
              backgroundColor: colors.bluePrimary,
              width: `${Math.max(0, Math.min(100, scrollProgress * 100))}%`,
            },
          ]}
        />
      </View>

      <View style={styles.inner}>
        {/* Brand Identity with Avatar + Glowing Dot */}
        <Pressable
          onPress={onScrollTop}
          accessibilityRole="button"
          accessibilityLabel="_IDK Home"
          style={[
            styles.brandButton,
            Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
          ]}
        >
          <View style={[styles.avatarWrap, { borderColor: colors.bluePrimary }]}>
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
          <View>
            <View style={styles.brandTitleRow}>
              <Text style={[styles.brandName, { color: colors.textPrimary }]}>
                {PROFILE.handle}
                <Text style={{ color: colors.blueSky }}>.</Text>
              </Text>
              <Animated.View
                style={[
                  styles.onlineDot,
                  { opacity: pulseAnim, backgroundColor: colors.emeraldDot },
                ]}
              />
            </View>
            <Text style={[styles.brandTag, { color: colors.textMuted }]}>
              Community Manager
            </Text>
          </View>
        </Pressable>

        {/* Desktop Links + Dark Theme Toggle + Hire Me */}
        {!isCompact ? (
          <View style={styles.navRight}>
            <View style={styles.linksRow}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => handleLinkPress(item.id)}
                    accessibilityRole="button"
                    style={[
                      styles.navLink,
                      Platform.OS === 'web'
                        ? ({
                            cursor: 'pointer',
                            transitionProperty: 'color',
                            transitionDuration: '160ms',
                          } as unknown as ViewStyle)
                        : undefined,
                    ]}
                  >
                    <Text
                      style={[
                        styles.navLinkText,
                        { color: isActive ? colors.blueSky : colors.textSecondary },
                        isActive ? styles.navLinkTextActive : undefined,
                      ]}
                    >
                      {item.label}
                    </Text>
                    <View
                      style={[
                        styles.navUnderline,
                        {
                          backgroundColor: colors.bluePrimary,
                          opacity: isActive ? 1 : 0,
                          transform: [{ scaleX: isActive ? 1 : 0.2 }],
                        },
                      ]}
                    />
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.ctaCluster}>
              <Pressable
                onPress={toggleTheme}
                accessibilityRole="button"
                accessibilityLabel={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                style={[
                  styles.themeButton,
                  {
                    backgroundColor: colors.toggleBg,
                    borderColor: colors.toggleBorder,
                  },
                  Platform.OS === 'web'
                    ? ({
                        cursor: 'pointer',
                        transitionProperty: 'background-color, border-color',
                        transitionDuration: '180ms',
                      } as unknown as ViewStyle)
                    : undefined,
                ]}
              >
                <Ionicons
                  name={isDark ? 'sunny' : 'moon'}
                  size={16}
                  color={isDark ? '#FBBF24' : colors.bluePrimary}
                />
                <Text style={[styles.themeButtonText, { color: colors.toggleText }]}>
                  {isDark ? 'Light' : 'Dark'}
                </Text>
              </Pressable>

              <ActionButton
                label="Hire Me"
                iconName="flash-outline"
                compact
                onPress={() => handleLinkPress('contact')}
              />
            </View>
          </View>
        ) : (
          <View style={styles.mobileRight}>
            <Pressable
              onPress={toggleTheme}
              accessibilityRole="button"
              accessibilityLabel={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              style={[
                styles.themeIconOnly,
                {
                  backgroundColor: colors.toggleBg,
                  borderColor: colors.toggleBorder,
                },
                Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
              ]}
            >
              <Ionicons
                name={isDark ? 'sunny' : 'moon'}
                size={17}
                color={isDark ? '#FBBF24' : colors.bluePrimary}
              />
            </Pressable>

            <ActionButton
              label="Hire Me"
              compact
              onPress={() => handleLinkPress('contact')}
            />

            <Pressable
              onPress={() => setMenuOpen((prev) => !prev)}
              accessibilityRole="button"
              style={[
                styles.menuToggle,
                {
                  borderColor: colors.borderLight,
                  backgroundColor: colors.surfaceSoft,
                },
                Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
              ]}
              accessibilityLabel="Toggle navigation menu"
            >
              <Ionicons
                name={menuOpen ? 'close' : 'menu'}
                size={22}
                color={colors.textPrimary}
              />
            </Pressable>
          </View>
        )}
      </View>

      {/* Signature Aurora Light Bar when Scrolled (from Sir_portfolio) */}
      {isScrolled ? (
        <View style={styles.auroraTrack} pointerEvents="none">
          <Animated.View
            style={[
              styles.auroraBeam,
              {
                backgroundColor: colors.blueSky,
                transform: [{ translateX: auroraTranslateX }],
              },
            ]}
          />
        </View>
      ) : null}

      {/* Mobile Dropdown Drawer */}
      {isCompact && menuOpen ? (
        <View
          style={[
            styles.mobileDrawer,
            {
              borderTopColor: colors.borderLight,
              backgroundColor: colors.cardBg,
            },
          ]}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => handleLinkPress(item.id)}
                style={[
                  styles.mobileLink,
                  isActive ? { backgroundColor: colors.blueSoftBg } : undefined,
                ]}
              >
                <Text
                  style={[
                    styles.mobileLinkText,
                    { color: isActive ? colors.bluePrimary : colors.textSecondary },
                    isActive ? styles.navLinkTextActive : undefined,
                  ]}
                >
                  {item.label}
                </Text>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={isActive ? colors.bluePrimary : colors.textMuted}
                />
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    zIndex: 50,
    position: 'relative',
    overflow: 'visible',
  },
  progressTrack: {
    height: 3,
    width: '100%',
  },
  progressFill: {
    height: '100%',
  },
  auroraTrack: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 2,
    overflow: 'hidden',
    alignItems: 'center',
  },
  auroraBeam: {
    width: '48%',
    height: 2,
    opacity: 0.75,
    borderRadius: 2,
  },
  inner: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth + 64,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 11,
    borderWidth: 2,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandName: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  brandTag: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  navRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navLink: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    position: 'relative',
    alignItems: 'center',
  },
  navLinkText: {
    fontSize: 14,
    fontWeight: '600',
  },
  navLinkTextActive: {
    fontWeight: '700',
  },
  navUnderline: {
    position: 'absolute',
    bottom: 2,
    left: 10,
    right: 10,
    height: 2,
    borderRadius: 2,
  },
  ctaCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  themeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8.5,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  themeButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  mobileRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  themeIconOnly: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuToggle: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileDrawer: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    paddingTop: 6,
    borderTopWidth: 1,
    gap: 6,
  },
  mobileLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  mobileLinkText: {
    fontSize: 15,
    fontWeight: '600',
  },
});

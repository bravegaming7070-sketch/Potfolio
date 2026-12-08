import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NAV_ITEMS, SectionId } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from './ActionButton';

interface NavbarProps {
  activeSection: SectionId;
  scrollProgress: number;
  onNavigate: (sectionId: SectionId) => void;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function Navbar({ activeSection, scrollProgress, onNavigate }: NavbarProps) {
  const { colors, isDark, toggleTheme } = useTheme();
  const { width } = useWindowDimensions();
  const isCompact = width < 920;
  const isWideDesktop = width >= 1080;
  const [menuOpen, setMenuOpen] = useState(false);

  const auroraAnim = useRef(new Animated.Value(0)).current;
  const isScrolled = scrollProgress > 0.008;

  useEffect(() => {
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
    auroraLoop.start();
    return () => auroraLoop.stop();
  }, [auroraAnim]);

  const handleLinkPress = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const auroraTranslateX = auroraAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-90, 90],
  });

  const pillSurfaceStyle = {
    backgroundColor: isDark
      ? isScrolled
        ? 'rgba(11, 24, 51, 0.56)'
        : 'rgba(11, 24, 51, 0.34)'
      : isScrolled
      ? 'rgba(255, 255, 255, 0.68)'
      : 'rgba(255, 255, 255, 0.46)',
    borderColor: isDark ? 'rgba(148, 190, 255, 0.24)' : 'rgba(29, 99, 237, 0.2)',
  };

  const glassBlurStyle =
    Platform.OS === 'web'
      ? ({
          backdropFilter: 'blur(16px) saturate(1.6)',
          WebkitBackdropFilter: 'blur(16px) saturate(1.6)',
        } as unknown as ViewStyle)
      : undefined;

  const activeItemLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? 'Menu';

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      {/* Subtle Top Scroll Progress Line */}
      <View style={styles.progressTrack} pointerEvents="none">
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

      <View style={styles.inner} pointerEvents="box-none">
        {!isCompact ? (
          <>
            {/* Invisible spacer to keep the nav pill centered on wide screens */}
            {isWideDesktop ? <View style={styles.leftSpacer} pointerEvents="none" /> : null}

            {/* Centered Transparent Pill Navbar */}
            <View
              style={[
                styles.navPill,
                isScrolled ? SHADOWS.navbar : undefined,
                pillSurfaceStyle,
                glassBlurStyle,
              ]}
            >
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
                        isActive ? { backgroundColor: colors.blueSoftBg } : undefined,
                        Platform.OS === 'web'
                          ? ({
                              cursor: 'pointer',
                              transitionProperty: 'background-color, color',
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
                    </Pressable>
                  );
                })}
              </View>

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
            </View>

            {/* Separate Dark Toggle + Hire Me Button Cluster */}
            <View
              style={[styles.rightCluster, isWideDesktop ? styles.rightFlex : undefined]}
              pointerEvents="box-none"
            >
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
          </>
        ) : (
          <>
            {/* Mobile: Transparent Menu Pill + Separate Dark Toggle & Hire Me */}
            <Pressable
              onPress={() => setMenuOpen((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel="Toggle navigation menu"
              style={[
                styles.mobileMenuPill,
                SHADOWS.navbar,
                pillSurfaceStyle,
                glassBlurStyle,
                Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
              ]}
            >
              <Ionicons
                name={menuOpen ? 'close' : 'menu'}
                size={19}
                color={colors.textPrimary}
              />
              <Text style={[styles.mobileMenuPillText, { color: colors.textPrimary }]}>
                {activeItemLabel}
              </Text>
              <Ionicons
                name={menuOpen ? 'chevron-up' : 'chevron-down'}
                size={14}
                color={colors.textMuted}
              />
            </Pressable>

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
                  Platform.OS === 'web'
                    ? ({ cursor: 'pointer' } as unknown as ViewStyle)
                    : undefined,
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
            </View>
          </>
        )}
      </View>

      {/* Mobile Dropdown Drawer */}
      {isCompact && menuOpen ? (
        <View
          style={[
            styles.mobileDrawer,
            SHADOWS.cardHover,
            {
              borderColor: colors.borderMedium,
              backgroundColor: isDark
                ? 'rgba(11, 24, 51, 0.92)'
                : 'rgba(255, 255, 255, 0.94)',
            },
            glassBlurStyle,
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: 'transparent',
  },
  progressTrack: {
    height: 2.5,
    width: '100%',
    backgroundColor: 'transparent',
  },
  progressFill: {
    height: '100%',
  },
  inner: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth + 64,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  leftSpacer: {
    flex: 1,
  },
  navPill: {
    borderRadius: 999,
    borderWidth: 1.5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navLink: {
    paddingHorizontal: 14,
    paddingVertical: 7.5,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLinkText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  navLinkTextActive: {
    fontWeight: '700',
  },
  auroraTrack: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    right: 20,
    height: 1.5,
    overflow: 'hidden',
    alignItems: 'center',
  },
  auroraBeam: {
    width: '45%',
    height: 1.5,
    opacity: 0.7,
    borderRadius: 2,
  },
  rightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  rightFlex: {
    flex: 1,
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
  mobileMenuPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  mobileMenuPillText: {
    fontSize: 13.5,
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
  mobileDrawer: {
    marginHorizontal: 20,
    marginTop: 4,
    padding: 10,
    borderRadius: 18,
    borderWidth: 1.5,
    gap: 4,
  },
  mobileLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  mobileLinkText: {
    fontSize: 15,
    fontWeight: '600',
  },
});

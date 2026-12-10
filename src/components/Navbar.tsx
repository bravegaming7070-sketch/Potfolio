import React, { useState } from 'react';
import {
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
  isScrolled: boolean;
  onNavigate: (sectionId: SectionId) => void;
}

export function Navbar({ activeSection, isScrolled, onNavigate }: NavbarProps) {
  const { colors, isDark, toggleTheme } = useTheme();
  const { width } = useWindowDimensions();
  const isCompact = width < 920;
  const isWideDesktop = width >= 1080;
  const isSmallPhone = width < 400;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkPress = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  // Solid-enough translucent surface on mobile (where blur is disabled for 60fps),
  // glass-blurred on desktop fine-pointer devices.
  const pillSurfaceStyle = {
    backgroundColor: isCompact
      ? isDark
        ? 'rgba(14, 30, 62, 0.94)'
        : 'rgba(255, 255, 255, 0.94)'
      : isDark
      ? isScrolled
        ? 'rgba(14, 30, 62, 0.72)'
        : 'rgba(14, 30, 62, 0.45)'
      : isScrolled
      ? 'rgba(255, 255, 255, 0.78)'
      : 'rgba(255, 255, 255, 0.56)',
    borderColor: isScrolled ? colors.borderMedium : colors.borderLight,
  };

  const glassBlurStyle =
    Platform.OS === 'web' && !isCompact
      ? ({
          backdropFilter: 'blur(14px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(14px) saturate(1.5)',
        } as unknown as ViewStyle)
      : undefined;

  const activeItemLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? 'Menu';

  return (
    <View
      style={[
        styles.wrapper,
        Platform.OS === 'web' ? ({ position: 'fixed' } as unknown as ViewStyle) : undefined,
      ]}
      pointerEvents="box-none"
    >
      <View
        style={[
          styles.inner,
          { paddingHorizontal: isSmallPhone ? 12 : 20 },
        ]}
        pointerEvents="box-none"
      >
        {!isCompact ? (
          <>
            {isWideDesktop ? <View style={styles.leftSpacer} pointerEvents="none" /> : null}

            {/* Centered Transparent Pill Navbar */}
            <View
              dataSet={{ glass: 'true' }}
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
                Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
              ]}
            >
              <Ionicons
                name={menuOpen ? 'close' : 'menu'}
                size={18}
                color={colors.textPrimary}
              />
              <Text
                numberOfLines={1}
                style={[styles.mobileMenuPillText, { color: colors.textPrimary }]}
              >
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
            colors.shadowCardHover,
            {
              marginHorizontal: isSmallPhone ? 12 : 20,
              borderColor: colors.borderMedium,
              backgroundColor: isDark
                ? 'rgba(14, 30, 62, 0.98)'
                : 'rgba(255, 255, 255, 0.98)',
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: 'transparent',
  },
  inner: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth + 64,
    alignSelf: 'center',
    paddingTop: 14,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  leftSpacer: {
    flex: 1,
  },
  navPill: {
    borderRadius: 999,
    borderWidth: 1.5,
    paddingHorizontal: 8,
    paddingVertical: 5,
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
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
    maxWidth: '52%',
    flexShrink: 1,
  },
  mobileMenuPillText: {
    fontSize: 13,
    fontWeight: '700',
    flexShrink: 1,
  },
  mobileRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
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

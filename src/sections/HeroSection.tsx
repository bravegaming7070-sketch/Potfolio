import React, { useEffect, useRef } from 'react';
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
import { AVATAR_SOURCE, PROFILE, SectionId } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useTypewriter } from '../hooks/useTypewriter';
import { openSafeExternalUrl } from '../utils/safeLinks';
import { ActionButton } from '../components/ActionButton';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
  onScrollToSnapshot: () => void;
}

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function HeroSection({ onNavigate, onScrollToSnapshot }: HeroSectionProps) {
  const { colors, isDark } = useTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const isMobile = width < 560;

  const currentRole = useTypewriter(PROFILE.roles);

  const chip1Float = useRef(new Animated.Value(0)).current;
  const chip2Float = useRef(new Animated.Value(0)).current;
  const cursorAnim = useRef(new Animated.Value(1)).current;
  const cueBounce = useRef(new Animated.Value(0)).current;
  const blob1Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const c1 = Animated.loop(
      Animated.sequence([
        Animated.timing(chip1Float, {
          toValue: 1,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(chip1Float, {
          toValue: 0,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    const c2 = Animated.loop(
      Animated.sequence([
        Animated.timing(chip2Float, {
          toValue: 0,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(chip2Float, {
          toValue: 1,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    const cursorLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(cursorAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(cursorAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    const cueLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(cueBounce, {
          toValue: 1,
          duration: 950,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(cueBounce, {
          toValue: 0,
          duration: 950,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    const blobLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(blob1Anim, {
          toValue: 1,
          duration: 7000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(blob1Anim, {
          toValue: 0,
          duration: 7000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );

    c1.start();
    c2.start();
    cursorLoop.start();
    cueLoop.start();
    blobLoop.start();

    return () => {
      c1.stop();
      c2.stop();
      cursorLoop.stop();
      cueLoop.stop();
      blobLoop.stop();
    };
  }, [blob1Anim, chip1Float, chip2Float, cueBounce, cursorAnim]);

  const chip1Y = chip1Float.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
  const chip2Y = chip2Float.interpolate({ inputRange: [0, 1], outputRange: [-8, 0] });
  const cueY = cueBounce.interpolate({ inputRange: [0, 1], outputRange: [0, 6] });
  const blobX = blob1Anim.interpolate({ inputRange: [0, 1], outputRange: [0, 36] });
  const blobY = blob1Anim.interpolate({ inputRange: [0, 1], outputRange: [0, 24] });

  return (
    <View
      style={[
        styles.section,
        isWide ? styles.sectionDesktopMinHeight : undefined,
        {
          backgroundColor: colors.surfaceSoft,
          borderBottomColor: colors.borderLight,
        },
      ]}
    >
      {/* HeroBackground: Subtle Grid + Drifting Glow Blobs (from Sir_portfolio) */}
      {Platform.OS === 'web' ? (
        <View
          pointerEvents="none"
          style={[
            styles.bgGrid,
            {
              backgroundImage: isDark
                ? 'linear-gradient(to right, rgba(96, 165, 250, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(96, 165, 250, 0.06) 1px, transparent 1px)'
                : 'linear-gradient(to right, rgba(29, 99, 237, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 99, 237, 0.055) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            } as unknown as ViewStyle,
          ]}
        />
      ) : null}

      <Animated.View
        pointerEvents="none"
        style={[
          styles.glowTopLeft,
          {
            backgroundColor: isDark ? 'rgba(37, 99, 235, 0.16)' : 'rgba(29, 99, 237, 0.09)',
            transform: [{ translateX: blobX }, { translateY: blobY }],
          },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.glowBottomRight,
          {
            backgroundColor: isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(14, 165, 233, 0.09)',
          },
        ]}
      />

      <View
        style={[
          styles.container,
          { paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop },
        ]}
      >
        <View style={[styles.heroGrid, isWide ? styles.rowWide : styles.colReverse]}>
          {/* Left Column: Eyebrow, Giant Handle, Typewriter, Tagline, Actions & Socials */}
          <View style={isWide ? styles.leftCol : styles.fullCol}>
            <RevealOnScroll immediate variant="fade-up" delay={40}>
              <Text style={[styles.eyebrow, { color: colors.blueSky }]}>Hello, I am</Text>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={110}>
              <Text
                style={[
                  styles.heroHandle,
                  { color: colors.textPrimary },
                  isMobile ? styles.heroHandleMobile : undefined,
                ]}
              >
                _IDK<Text style={{ color: colors.bluePrimary }}>.</Text>
              </Text>
            </RevealOnScroll>

            {/* Live Typewriter Role Line (from Sir_portfolio) */}
            <RevealOnScroll immediate variant="fade-up" delay={180}>
              <View style={styles.typewriterRow}>
                <Text style={[styles.typewriterText, { color: colors.blueBright }]}>
                  {currentRole}
                </Text>
                <Animated.View
                  style={[
                    styles.cursor,
                    { backgroundColor: colors.blueSky, opacity: cursorAnim },
                  ]}
                />
              </View>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={240}>
              <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                <Text style={{ fontWeight: '700', color: colors.textPrimary }}>3 years</Text> in
                Minecraft and{' '}
                <Text style={{ fontWeight: '700', color: colors.textPrimary }}>2 years</Text> in
                Community Management across{' '}
                <Text style={{ fontWeight: '700', color: colors.bluePrimary }}>16+ servers</Text> —
                keeping EU &amp; NA communities active on an adjusted GMT +5 schedule.
              </Text>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={300}>
              <View style={styles.actionsBlock}>
                <View style={styles.ctaRow}>
                  <ActionButton
                    label="View My Experience"
                    iconName="arrow-forward"
                    variant="primary"
                    onPress={() => onNavigate('experience')}
                  />
                  <ActionButton
                    label="Contact Me"
                    iconName="mail-outline"
                    variant="secondary"
                    onPress={() => onNavigate('contact')}
                  />
                </View>

                {/* Quick Social Icon Row (from Sir_portfolio Hero) */}
                <View style={styles.socialsRow}>
                  <Pressable
                    onPress={() =>
                      openSafeExternalUrl(`https://discord.com/users/${PROFILE.discordId}`)
                    }
                    accessibilityRole="button"
                    accessibilityLabel="Discord Profile"
                    style={[
                      styles.socialCircle,
                      {
                        backgroundColor: colors.cardBg,
                        borderColor: colors.borderMedium,
                      },
                      Platform.OS === 'web'
                        ? ({ cursor: 'pointer' } as unknown as ViewStyle)
                        : undefined,
                    ]}
                  >
                    <Ionicons name="logo-discord" size={19} color={colors.bluePrimary} />
                  </Pressable>
                  <Pressable
                    onPress={() => onNavigate('contact')}
                    accessibilityRole="button"
                    accessibilityLabel="Email _IDK"
                    style={[
                      styles.socialCircle,
                      {
                        backgroundColor: colors.cardBg,
                        borderColor: colors.borderMedium,
                      },
                      Platform.OS === 'web'
                        ? ({ cursor: 'pointer' } as unknown as ViewStyle)
                        : undefined,
                    ]}
                  >
                    <Ionicons name="mail" size={19} color={colors.bluePrimary} />
                  </Pressable>
                  <View
                    style={[
                      styles.rateTagPill,
                      {
                        backgroundColor: colors.blueSoftBg,
                        borderColor: colors.borderMedium,
                      },
                    ]}
                  >
                    <Ionicons name="logo-bitcoin" size={14} color={colors.bluePrimary} />
                    <Text style={[styles.rateTagText, { color: colors.blueSoftText }]}>
                      {PROFILE.pricingRange} • {PROFILE.paymentMethod}
                    </Text>
                  </View>
                </View>
              </View>
            </RevealOnScroll>
          </View>

          {/* Right Column: HeroPortrait Frame + Offset Decorative Border + 2 Floating Chips */}
          <View style={isWide ? styles.rightCol : styles.portraitMobileWrap}>
            <RevealOnScroll immediate variant="zoom-in" delay={140}>
              <View style={[styles.portraitRoot, isWide ? styles.portraitRootDesktop : styles.portraitRootMobile]}>
                {/* Offset decorative glowing frame behind portrait */}
                {isWide ? (
                  <View
                    pointerEvents="none"
                    style={[
                      styles.portraitDeco,
                      {
                        borderColor: colors.bluePrimary,
                        backgroundColor: colors.blueSoftBg,
                      },
                    ]}
                  />
                ) : null}

                {/* Main Pixel Avatar Frame */}
                <View
                  style={[
                    styles.portraitFrame,
                    SHADOWS.cardHover,
                    isWide ? styles.portraitFrameDesktop : styles.portraitFrameMobile,
                    {
                      borderColor: colors.borderMedium,
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  <Image
                    source={AVATAR_SOURCE}
                    accessibilityLabel="_IDK Minecraft pixel character portrait"
                    style={[
                      styles.portraitImage,
                      Platform.OS === 'web'
                        ? ({ imageRendering: 'pixelated' } as unknown as ImageStyle)
                        : undefined,
                    ]}
                  />
                </View>

                {/* Floating Glass Chip 1 (Bottom-Left on desktop) */}
                {isWide ? (
                  <Animated.View
                    pointerEvents="none"
                    style={[
                      styles.chip,
                      styles.chip1,
                      SHADOWS.card,
                      {
                        backgroundColor: colors.navbarBg,
                        borderColor: colors.borderMedium,
                        transform: [{ translateY: chip1Y }],
                      },
                      Platform.OS === 'web'
                        ? ({
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                          } as unknown as ViewStyle)
                        : undefined,
                    ]}
                  >
                    <View style={[styles.chipIconTile, { backgroundColor: colors.blueSoftBg }]}>
                      <Ionicons name="shield-checkmark" size={18} color={colors.bluePrimary} />
                    </View>
                    <View>
                      <Text style={[styles.chipPrimary, { color: colors.textPrimary }]}>
                        55+ Vouches
                      </Text>
                      <Text style={[styles.chipSecondary, { color: colors.textMuted }]}>
                        0 De-vouches • Verified
                      </Text>
                    </View>
                  </Animated.View>
                ) : null}

                {/* Floating Glass Chip 2 (Top-Right on desktop) */}
                {isWide ? (
                  <Animated.View
                    pointerEvents="none"
                    style={[
                      styles.chip,
                      styles.chip2,
                      SHADOWS.card,
                      {
                        backgroundColor: colors.navbarBg,
                        borderColor: colors.borderMedium,
                        transform: [{ translateY: chip2Y }],
                      },
                      Platform.OS === 'web'
                        ? ({
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                          } as unknown as ViewStyle)
                        : undefined,
                    ]}
                  >
                    <View style={[styles.chipIconTile, { backgroundColor: colors.emeraldBg }]}>
                      <Ionicons name="location" size={18} color={colors.emeraldText} />
                    </View>
                    <View>
                      <Text style={[styles.chipPrimary, { color: colors.textPrimary }]}>
                        Pakistan • GMT +5
                      </Text>
                      <Text style={[styles.chipSecondary, { color: colors.textMuted }]}>
                        EU / NA Adjusted Hours
                      </Text>
                    </View>
                  </Animated.View>
                ) : null}
              </View>
            </RevealOnScroll>
          </View>
        </View>

        {/* Bottom ScrollCue (from Sir_portfolio) */}
        <Pressable
          onPress={onScrollToSnapshot}
          accessibilityRole="button"
          accessibilityLabel="Scroll to Manager Snapshot section"
          style={[
            styles.scrollCue,
            Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
          ]}
        >
          <Text style={[styles.scrollCueLabel, { color: colors.textMuted }]}>Scroll</Text>
          <Animated.View style={{ transform: [{ translateY: cueY }] }}>
            <Ionicons name="arrow-down" size={16} color={colors.blueSky} />
          </Animated.View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderBottomWidth: 1,
    overflow: 'hidden',
    paddingTop: 94,
    paddingBottom: 42,
    justifyContent: 'center',
    position: 'relative',
  },
  sectionDesktopMinHeight: {
    minHeight: 790,
  },
  bgGrid: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  glowTopLeft: {
    position: 'absolute',
    top: -120,
    left: -100,
    width: 460,
    height: 460,
    borderRadius: 230,
  },
  glowBottomRight: {
    position: 'absolute',
    bottom: -140,
    right: -100,
    width: 440,
    height: 440,
    borderRadius: 220,
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth + 64,
    alignSelf: 'center',
    gap: 28,
  },
  heroGrid: {
    gap: 36,
    alignItems: 'center',
  },
  rowWide: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  colReverse: {
    flexDirection: 'column-reverse',
  },
  leftCol: {
    flex: 1.12,
    paddingRight: 16,
  },
  fullCol: {
    width: '100%',
    alignItems: 'flex-start',
  },
  rightCol: {
    flex: 0.9,
    alignItems: 'center',
  },
  portraitMobileWrap: {
    width: '100%',
    alignItems: 'center',
  },
  eyebrow: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  heroHandle: {
    fontSize: 64,
    fontWeight: '900',
    letterSpacing: -2,
    lineHeight: 72,
    marginBottom: 10,
  },
  heroHandleMobile: {
    fontSize: 48,
    lineHeight: 54,
  },
  typewriterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 36,
    marginBottom: 18,
  },
  typewriterText: {
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  cursor: {
    width: 3,
    height: 24,
    marginLeft: 5,
    borderRadius: 2,
  },
  heroSubtitle: {
    fontSize: 16.5,
    lineHeight: 26,
    marginBottom: 28,
    maxWidth: 540,
  },
  actionsBlock: {
    gap: 18,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  socialsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
  },
  socialCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rateTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
  },
  rateTagText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  portraitRoot: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  portraitRootDesktop: {
    width: 340,
    height: 360,
  },
  portraitRootMobile: {
    width: 190,
    height: 190,
  },
  portraitDeco: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: -14,
    bottom: -14,
    borderRadius: 26,
    borderWidth: 1.5,
    opacity: 0.65,
  },
  portraitFrame: {
    overflow: 'hidden',
    borderWidth: 2,
    width: '100%',
    height: '100%',
  },
  portraitFrameDesktop: {
    borderRadius: 26,
  },
  portraitFrameMobile: {
    borderRadius: 95,
  },
  portraitImage: {
    width: '100%',
    height: '100%',
  },
  chip: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  chip1: {
    left: -34,
    bottom: 24,
  },
  chip2: {
    right: -28,
    top: 22,
  },
  chipIconTile: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipPrimary: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  chipSecondary: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  scrollCue: {
    alignSelf: 'center',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  scrollCueLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
});

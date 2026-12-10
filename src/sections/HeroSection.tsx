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
import { SPACING } from '../theme/theme';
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
  const isSmallPhone = width < 430;

  const currentRole = useTypewriter(PROFILE.roles);

  const chip1Float = useRef(new Animated.Value(0)).current;
  const chip2Float = useRef(new Animated.Value(0)).current;
  const cursorAnim = useRef(new Animated.Value(1)).current;
  const cueBounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (Platform.OS === 'web') return;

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

    c1.start();
    c2.start();
    cursorLoop.start();
    cueLoop.start();

    return () => {
      c1.stop();
      c2.stop();
      cursorLoop.stop();
      cueLoop.stop();
    };
  }, [chip1Float, chip2Float, cueBounce, cursorAnim]);

  const chip1Y = chip1Float.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
  const chip2Y = chip2Float.interpolate({ inputRange: [0, 1], outputRange: [-8, 0] });
  const cueY = cueBounce.interpolate({ inputRange: [0, 1], outputRange: [0, 6] });

  return (
    <View
      style={[
        styles.section,
        isWide ? styles.sectionDesktopMinHeight : undefined,
        {
          paddingTop: isMobile ? 84 : 94,
          paddingBottom: isMobile ? 32 : 42,
          backgroundColor: colors.surfaceSoft,
          borderBottomColor: colors.borderLight,
        },
      ]}
    >
      {/* Subtle Grid + Ambient Glow Layers (static GPU layers, zero JS loops) */}
      {Platform.OS === 'web' ? (
        <View
          pointerEvents="none"
          style={[
            styles.bgGrid,
            {
              backgroundImage: isDark
                ? 'linear-gradient(to right, rgba(96, 165, 250, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(96, 165, 250, 0.05) 1px, transparent 1px)'
                : 'linear-gradient(to right, rgba(29, 99, 237, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 99, 237, 0.05) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            } as unknown as ViewStyle,
          ]}
        />
      ) : null}

      <View
        pointerEvents="none"
        style={[
          styles.glowTopLeft,
          {
            backgroundColor: isDark ? 'rgba(37, 99, 235, 0.14)' : 'rgba(29, 99, 237, 0.08)',
          },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.glowBottomRight,
          {
            backgroundColor: isDark ? 'rgba(56, 189, 248, 0.1)' : 'rgba(14, 165, 233, 0.08)',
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
          {/* Left Column: Intro + Typewriter + Concise Tagline + Actions */}
          <View style={isWide ? styles.leftCol : styles.fullCol}>
            <RevealOnScroll immediate variant="fade-up" delay={30}>
              <Text style={[styles.eyebrow, { color: colors.blueSky }]}>Hello, I am</Text>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={80}>
              <Text
                style={[
                  styles.heroHandle,
                  { color: colors.textPrimary },
                  isMobile ? styles.heroHandleMobile : undefined,
                  isSmallPhone ? styles.heroHandleSmall : undefined,
                ]}
              >
                {PROFILE.handle}
                <Text style={{ color: colors.bluePrimary }}>.</Text>
              </Text>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={130}>
              <View style={styles.typewriterRow}>
                <Text
                  numberOfLines={1}
                  style={[
                    styles.typewriterText,
                    isSmallPhone ? styles.typewriterSmall : undefined,
                    { color: colors.blueBright },
                  ]}
                >
                  {currentRole}
                </Text>
                {Platform.OS === 'web' ? (
                  <View
                    dataSet={{ anim: 'cursor-blink' }}
                    style={[styles.cursor, { backgroundColor: colors.blueSky }]}
                  />
                ) : (
                  <Animated.View
                    style={[
                      styles.cursor,
                      { backgroundColor: colors.blueSky, opacity: cursorAnim },
                    ]}
                  />
                )}
              </View>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={180}>
              <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                Helping Minecraft networks build active, organized, and lasting player communities
                across EU &amp; NA timezones.
              </Text>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={230}>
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

                <View style={styles.socialsRow}>
                  <Pressable
                    onPress={() =>
                      openSafeExternalUrl(`https://discord.com/users/${PROFILE.discordId}`)
                    }
                    accessibilityRole="button"
                    accessibilityLabel="Discord Profile"
                    style={[
                      styles.socialCircle,
                      colors.shadowCard,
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
                    accessibilityLabel={`Email ${PROFILE.handle}`}
                    style={[
                      styles.socialCircle,
                      colors.shadowCard,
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
                </View>
              </View>
            </RevealOnScroll>
          </View>

          {/* Right Column: HeroPortrait Frame + GPU CSS Floating Chips */}
          <View style={isWide ? styles.rightCol : styles.portraitMobileWrap}>
            <RevealOnScroll immediate variant="zoom-in" delay={100}>
              <View
                style={[
                  styles.portraitRoot,
                  isWide ? styles.portraitRootDesktop : styles.portraitRootMobile,
                ]}
              >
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

                <View
                  style={[
                    styles.portraitFrame,
                    colors.shadowCardHover,
                    isWide ? styles.portraitFrameDesktop : styles.portraitFrameMobile,
                    {
                      borderColor: colors.borderMedium,
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  <Image
                    source={AVATAR_SOURCE}
                    accessibilityLabel={`${PROFILE.handle} Minecraft pixel character portrait`}
                    style={[
                      styles.portraitImage,
                      Platform.OS === 'web'
                        ? ({ imageRendering: 'pixelated' } as unknown as ImageStyle)
                        : undefined,
                    ]}
                  />
                </View>

                {isWide ? (
                  Platform.OS === 'web' ? (
                    <>
                      <View
                        pointerEvents="none"
                        dataSet={{ anim: 'float-a', glass: 'true' }}
                        style={[
                          styles.chip,
                          styles.chip1,
                          colors.shadowCard,
                          {
                            backgroundColor: colors.navbarBg,
                            borderColor: colors.borderMedium,
                          },
                          ({
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                          } as unknown as ViewStyle),
                        ]}
                      >
                        <View style={[styles.chipIconTile, { backgroundColor: colors.blueSoftBg }]}>
                          <Ionicons name="shield-checkmark" size={18} color={colors.bluePrimary} />
                        </View>
                        <View>
                          <Text style={[styles.chipPrimary, { color: colors.textPrimary }]}>
                            {PROFILE.vouchesCount}+ Vouches
                          </Text>
                          <Text style={[styles.chipSecondary, { color: colors.textMuted }]}>
                            0 De-vouches • Verified
                          </Text>
                        </View>
                      </View>

                      <View
                        pointerEvents="none"
                        dataSet={{ anim: 'float-b', glass: 'true' }}
                        style={[
                          styles.chip,
                          styles.chip2,
                          colors.shadowCard,
                          {
                            backgroundColor: colors.navbarBg,
                            borderColor: colors.borderMedium,
                          },
                          ({
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                          } as unknown as ViewStyle),
                        ]}
                      >
                        <View style={[styles.chipIconTile, { backgroundColor: colors.blueSoftBg }]}>
                          <Ionicons name="location" size={18} color={colors.bluePrimary} />
                        </View>
                        <View>
                          <Text style={[styles.chipPrimary, { color: colors.textPrimary }]}>
                            Pakistan • GMT +5
                          </Text>
                          <Text style={[styles.chipSecondary, { color: colors.textMuted }]}>
                            EU / NA Adjusted Hours
                          </Text>
                        </View>
                      </View>
                    </>
                  ) : (
                    <>
                      <Animated.View
                        pointerEvents="none"
                        style={[
                          styles.chip,
                          styles.chip1,
                          colors.shadowCard,
                          {
                            backgroundColor: colors.navbarBg,
                            borderColor: colors.borderMedium,
                            transform: [{ translateY: chip1Y }],
                          },
                        ]}
                      >
                        <View style={[styles.chipIconTile, { backgroundColor: colors.blueSoftBg }]}>
                          <Ionicons name="shield-checkmark" size={18} color={colors.bluePrimary} />
                        </View>
                        <View>
                          <Text style={[styles.chipPrimary, { color: colors.textPrimary }]}>
                            {PROFILE.vouchesCount}+ Vouches
                          </Text>
                          <Text style={[styles.chipSecondary, { color: colors.textMuted }]}>
                            0 De-vouches • Verified
                          </Text>
                        </View>
                      </Animated.View>

                      <Animated.View
                        pointerEvents="none"
                        style={[
                          styles.chip,
                          styles.chip2,
                          colors.shadowCard,
                          {
                            backgroundColor: colors.navbarBg,
                            borderColor: colors.borderMedium,
                            transform: [{ translateY: chip2Y }],
                          },
                        ]}
                      >
                        <View style={[styles.chipIconTile, { backgroundColor: colors.blueSoftBg }]}>
                          <Ionicons name="location" size={18} color={colors.bluePrimary} />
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
                    </>
                  )
                ) : null}
              </View>
            </RevealOnScroll>
          </View>
        </View>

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
          {Platform.OS === 'web' ? (
            <View dataSet={{ anim: 'cue-bounce' }}>
              <Ionicons name="arrow-down" size={16} color={colors.blueSky} />
            </View>
          ) : (
            <Animated.View style={{ transform: [{ translateY: cueY }] }}>
              <Ionicons name="arrow-down" size={16} color={colors.blueSky} />
            </Animated.View>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderBottomWidth: 1,
    overflow: 'hidden',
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
    width: 440,
    height: 440,
    borderRadius: 220,
  },
  glowBottomRight: {
    position: 'absolute',
    bottom: -140,
    right: -100,
    width: 420,
    height: 420,
    borderRadius: 210,
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth + 64,
    alignSelf: 'center',
    gap: 24,
  },
  heroGrid: {
    gap: 28,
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
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  heroHandle: {
    fontSize: 62,
    fontWeight: '900',
    letterSpacing: -2,
    lineHeight: 70,
    marginBottom: 8,
  },
  heroHandleMobile: {
    fontSize: 44,
    lineHeight: 50,
  },
  heroHandleSmall: {
    fontSize: 38,
    lineHeight: 44,
  },
  typewriterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 32,
    marginBottom: 14,
    maxWidth: '100%',
  },
  typewriterText: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  typewriterSmall: {
    fontSize: 18,
  },
  cursor: {
    width: 3,
    height: 22,
    marginLeft: 5,
    borderRadius: 2,
  },
  heroSubtitle: {
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 24,
    maxWidth: 530,
  },
  actionsBlock: {
    gap: 16,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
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
    width: 172,
    height: 172,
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
    borderRadius: 86,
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
    marginTop: 6,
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

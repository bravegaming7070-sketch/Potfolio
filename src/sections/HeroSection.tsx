import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  ImageStyle,
  Platform,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AVATAR_SOURCE, PROFILE, SectionId } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from '../components/ActionButton';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

const QUICK_HIGHLIGHTS: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}[] = [
  {
    icon: 'globe-outline',
    label: 'Timezone & Coverage',
    value: `${PROFILE.timezone} • ${PROFILE.timezoneNote}`,
  },
  {
    icon: 'shield-checkmark-outline',
    label: 'Reputation',
    value: `${PROFILE.vouchesCount}+ Vouches (${PROFILE.devouchesCount} De-vouches)`,
  },
  {
    icon: 'wallet-outline',
    label: 'Pricing & Payment',
    value: `${PROFILE.pricingRange} • ${PROFILE.paymentMethod}`,
  },
  {
    icon: 'logo-discord',
    label: 'Direct Discord',
    value: PROFILE.discordUsername,
  },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= 920;
  const isMobile = width < 560;

  const floatAnim = useRef(new Animated.Value(0)).current;
  const haloAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );
    const haloLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(haloAnim, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(haloAnim, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    );

    floatLoop.start();
    haloLoop.start();
    return () => {
      floatLoop.stop();
      haloLoop.stop();
    };
  }, [floatAnim, haloAnim]);

  const cardFloatY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -7],
  });

  const haloScale = haloAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.07],
  });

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
      {/* Subtle Blue Glow Accents */}
      <View style={styles.glowTopRight} pointerEvents="none" />
      <View style={styles.glowBottomLeft} pointerEvents="none" />

      <View
        style={[
          styles.container,
          { paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop },
        ]}
      >
        {/* Top Featured Profile Avatar Banner */}
        <RevealOnScroll immediate variant="fade-up" delay={20}>
          <View
            style={[
              styles.topProfileBar,
              SHADOWS.card,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.borderMedium,
              },
            ]}
          >
            <View style={styles.topAvatarCluster}>
              <Animated.View
                style={[
                  styles.topAvatarRing,
                  {
                    borderColor: colors.bluePrimary,
                    backgroundColor: colors.blueSoftBg,
                    transform: [{ scale: haloScale }],
                  },
                ]}
              >
                <Image
                  source={AVATAR_SOURCE}
                  accessibilityLabel="_IDK Minecraft pixel character avatar"
                  style={[
                    styles.topAvatarImg,
                    Platform.OS === 'web'
                      ? ({ imageRendering: 'pixelated' } as unknown as ImageStyle)
                      : undefined,
                  ]}
                />
              </Animated.View>
              <View
                style={[
                  styles.liveStatusDot,
                  { backgroundColor: colors.emeraldDot, borderColor: colors.cardBg },
                ]}
              />
            </View>

            <View style={styles.topProfileMeta}>
              <View style={styles.topNameRow}>
                <Text style={[styles.topHandle, { color: colors.textPrimary }]}>
                  {PROFILE.handle}
                </Text>
                <View
                  style={[
                    styles.verifiedPill,
                    {
                      backgroundColor: colors.blueSoftBg,
                      borderColor: colors.borderMedium,
                    },
                  ]}
                >
                  <Ionicons name="shield-checkmark" size={13} color={colors.bluePrimary} />
                  <Text style={[styles.verifiedPillText, { color: colors.bluePrimary }]}>
                    55+ Vouches • 0 De-vouches
                  </Text>
                </View>
              </View>
              <Text style={[styles.topBioLine, { color: colors.textSecondary }]}>
                Minecraft Community &amp; Executive Manager • {PROFILE.age} y/o • {PROFILE.country}{' '}
                ({PROFILE.timezone})
              </Text>
            </View>

            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor: colors.emeraldBg,
                  borderColor: colors.emeraldBorder,
                },
              ]}
            >
              <View style={[styles.statusDot, { backgroundColor: colors.emeraldDot }]} />
              <Text style={[styles.statusText, { color: colors.emeraldText }]}>
                Available • {PROFILE.timezoneNote}
              </Text>
            </View>
          </View>
        </RevealOnScroll>

        {/* Main Hero Columns */}
        <View style={[styles.heroGrid, isWide ? styles.rowWide : styles.colNarrow]}>
          {/* Left Column: Concise Headline & CTAs */}
          <View style={isWide ? styles.leftCol : styles.fullCol}>
            <RevealOnScroll immediate variant="fade-up" delay={100}>
              <Text
                style={[
                  styles.heroTitle,
                  { color: colors.textPrimary },
                  isMobile ? styles.heroTitleMobile : undefined,
                ]}
              >
                Building Active,{' '}
                <Text style={{ color: colors.bluePrimary }}>Well-Managed</Text> &amp;{' '}
                <Text style={{ color: colors.blueSky }}>Thriving</Text> Minecraft Communities.
              </Text>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={170}>
              <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                <Text style={{ fontWeight: '700', color: colors.textPrimary }}>3 years</Text> in
                Minecraft and{' '}
                <Text style={{ fontWeight: '700', color: colors.textPrimary }}>1 year</Text> in
                Community Management across{' '}
                <Text style={{ fontWeight: '700', color: colors.bluePrimary }}>16+ servers</Text>{' '}
                — maintaining an adjusted GMT +5 schedule for EU &amp; NA teams.
              </Text>
            </RevealOnScroll>

            <RevealOnScroll immediate variant="fade-up" delay={240}>
              <View style={styles.ctaRow}>
                <ActionButton
                  label="Contact Me"
                  iconName="paper-plane"
                  variant="primary"
                  onPress={() => onNavigate('contact')}
                />
                <ActionButton
                  label="View My Experience"
                  iconName="layers-outline"
                  variant="secondary"
                  onPress={() => onNavigate('experience')}
                />
              </View>
            </RevealOnScroll>
          </View>

          {/* Right Column: Quick Profile Highlights Card */}
          <View style={isWide ? styles.rightCol : styles.fullCol}>
            <RevealOnScroll immediate variant="zoom-in" delay={140}>
              <Animated.View
                style={[
                  styles.overviewCard,
                  SHADOWS.cardHover,
                  {
                    backgroundColor: colors.cardBg,
                    borderColor: colors.borderMedium,
                    transform: [{ translateY: cardFloatY }],
                  },
                ]}
              >
                <View style={styles.overviewHeader}>
                  <View style={[styles.badgeIcon, { backgroundColor: colors.blueSoftBg }]}>
                    <Ionicons name="sparkles" size={18} color={colors.bluePrimary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
                      At a Glance
                    </Text>
                    <Text style={[styles.cardSubtitle, { color: colors.textMuted }]}>
                      Scroll down for full Manager Snapshot stats
                    </Text>
                  </View>
                </View>

                <View style={styles.highlightList}>
                  {QUICK_HIGHLIGHTS.map((item) => (
                    <View
                      key={item.label}
                      style={[
                        styles.highlightRow,
                        {
                          backgroundColor: colors.surfaceSoft,
                          borderColor: colors.borderLight,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.highlightIconBox,
                          { backgroundColor: colors.blueSoftBg },
                        ]}
                      >
                        <Ionicons name={item.icon} size={17} color={colors.bluePrimary} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.highlightLabel, { color: colors.textMuted }]}>
                          {item.label}
                        </Text>
                        <Text style={[styles.highlightValue, { color: colors.textPrimary }]}>
                          {item.value}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              </Animated.View>
            </RevealOnScroll>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderBottomWidth: 1,
    overflow: 'hidden',
    paddingTop: 36,
    paddingBottom: 76,
    justifyContent: 'center',
  },
  sectionDesktopMinHeight: {
    minHeight: 740,
  },
  glowTopRight: {
    position: 'absolute',
    top: -120,
    right: -80,
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: 'rgba(37, 99, 235, 0.09)',
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: -140,
    left: -100,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: 'rgba(14, 165, 233, 0.08)',
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth + 64,
    alignSelf: 'center',
    gap: 36,
  },
  topProfileBar: {
    borderRadius: 20,
    borderWidth: 1.5,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 16,
  },
  topAvatarCluster: {
    position: 'relative',
  },
  topAvatarRing: {
    width: 74,
    height: 74,
    borderRadius: 18,
    borderWidth: 2.5,
    padding: 3,
    overflow: 'hidden',
  },
  topAvatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: 13,
  },
  liveStatusDot: {
    position: 'absolute',
    right: -3,
    bottom: -3,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 3,
  },
  topProfileMeta: {
    flex: 1,
    minWidth: 210,
    gap: 4,
  },
  topNameRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
  },
  topHandle: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  verifiedPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  topBioLine: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  heroGrid: {
    gap: 36,
  },
  rowWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  colNarrow: {
    flexDirection: 'column',
  },
  leftCol: {
    flex: 1.08,
    paddingRight: 16,
  },
  rightCol: {
    flex: 0.95,
  },
  fullCol: {
    width: '100%',
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '800',
    lineHeight: 50,
    letterSpacing: -1,
    marginBottom: 16,
  },
  heroTitleMobile: {
    fontSize: 31,
    lineHeight: 38,
  },
  heroSubtitle: {
    fontSize: 16.5,
    lineHeight: 26,
    marginBottom: 26,
    maxWidth: 550,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  overviewCard: {
    borderRadius: 22,
    borderWidth: 1.5,
    padding: 22,
  },
  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  badgeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  cardSubtitle: {
    fontSize: 12.5,
    fontWeight: '600',
    marginTop: 2,
  },
  highlightList: {
    gap: 10,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: 13,
    borderRadius: 13,
    borderWidth: 1,
  },
  highlightIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  highlightValue: {
    fontSize: 13.5,
    fontWeight: '700',
    marginTop: 2,
  },
});

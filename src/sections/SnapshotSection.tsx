import React, { useState } from 'react';
import {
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
import { AVATAR_SOURCE, HERO_STATS, PROFILE } from '../data/portfolioData';
import { SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

export function SnapshotSection() {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 920;
  const isTablet = width >= 580 && width < 920;
  const isMobile = width < 560;

  const [statsActive, setStatsActive] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const cardBasis = isDesktop ? '23.2%' : isTablet ? '47.5%' : '100%';

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: colors.canvas,
          borderBottomColor: colors.borderLight,
          paddingVertical: isMobile ? 46 : 64,
          paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop,
        },
      ]}
    >
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Verified Metrics"
          title="Manager Snapshot"
          subtitle="Verified vouches, zero de-vouches, and network track record."
        />

        <RevealOnScroll
          variant="fade-up"
          requireScroll
          onReveal={() => setStatsActive(true)}
        >
          <HoverCard style={styles.snapshotCard}>
            <View style={styles.cardHeader}>
              <View style={[styles.avatarFrame, { borderColor: colors.bluePrimary }]}>
                <Image
                  source={AVATAR_SOURCE}
                  accessibilityLabel={`${PROFILE.handle} snapshot avatar`}
                  style={[
                    styles.avatarImage,
                    Platform.OS === 'web'
                      ? ({ imageRendering: 'pixelated' } as unknown as ImageStyle)
                      : undefined,
                  ]}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
                  {PROFILE.handle} — Reputation &amp; Scale
                </Text>
                <Text style={[styles.cardSubtitle, { color: colors.textMuted }]}>
                  {PROFILE.vouchPlatforms}
                </Text>
              </View>
              <Pressable
                onPress={() => {
                  setStatsActive(true);
                  setReplayKey((k) => k + 1);
                }}
                accessibilityRole="button"
                accessibilityLabel="Replay Manager Snapshot counters"
                style={[
                  styles.replayBadge,
                  {
                    backgroundColor: colors.blueSoftBg,
                    borderColor: colors.borderMedium,
                  },
                  Platform.OS === 'web'
                    ? ({ cursor: 'pointer' } as unknown as ViewStyle)
                    : undefined,
                ]}
              >
                <Ionicons name="refresh" size={13} color={colors.bluePrimary} />
                <Text style={[styles.verifiedText, { color: colors.blueSoftText }]}>Trusted</Text>
              </Pressable>
            </View>

            <View style={styles.statsGrid}>
              {HERO_STATS.map((stat, index) => (
                <View
                  key={stat.id}
                  style={[
                    styles.statBox,
                    {
                      flexBasis: cardBasis,
                      backgroundColor: colors.cardInnerBg,
                      borderColor: colors.borderLight,
                    },
                  ]}
                >
                  <View style={styles.statValueWrap}>
                    <AnimatedCounter
                      target={stat.targetNumber}
                      suffix={stat.suffix}
                      active={statsActive}
                      delay={60 + index * 120}
                      duration={1400}
                      replayKey={replayKey}
                      style={[styles.statNumber, { color: colors.blueSky }]}
                    />
                  </View>
                  <Text style={[styles.statLabel, { color: colors.textPrimary }]}>
                    {stat.label}
                  </Text>
                  <Text style={[styles.statSublabel, { color: colors.textSecondary }]}>
                    {stat.sublabel}
                  </Text>
                </View>
              ))}
            </View>
          </HoverCard>
        </RevealOnScroll>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderBottomWidth: 1,
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth,
    alignSelf: 'center',
  },
  snapshotCard: {
    borderRadius: 20,
    padding: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  avatarFrame: {
    width: 48,
    height: 48,
    borderRadius: 13,
    borderWidth: 2,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  cardSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  replayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  statBox: {
    flexGrow: 1,
    borderRadius: 15,
    borderWidth: 1,
    padding: 18,
  },
  statValueWrap: {
    height: 36,
    justifyContent: 'center',
    marginBottom: 6,
  },
  statNumber: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 36,
  },
  statLabel: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  statSublabel: {
    fontSize: 12,
    marginTop: 3,
  },
});

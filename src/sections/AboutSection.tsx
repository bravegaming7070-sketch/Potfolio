import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PROFILE, SectionId } from '../data/portfolioData';
import { SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from '../components/ActionButton';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

interface AboutSectionProps {
  onNavigate: (id: SectionId) => void;
}

const QUICK_FACTS: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}[] = [
  {
    icon: 'person-outline',
    label: 'Handle & Age',
    value: `${PROFILE.handle} • ${PROFILE.age} Years Old`,
  },
  {
    icon: 'location-outline',
    label: 'Location & Timezone',
    value: `${PROFILE.country} (${PROFILE.timezone})`,
  },
  {
    icon: 'time-outline',
    label: 'EU / NA Schedule',
    value: 'Adjusted Schedule — Always ready when needed',
  },
  {
    icon: 'cube-outline',
    label: 'Experience',
    value: `${PROFILE.minecraftYears} in Minecraft • ${PROFILE.managementYears} in Community Management`,
  },
  {
    icon: 'shield-checkmark-outline',
    label: 'Reputation',
    value: `${PROFILE.vouchesCount}+ Vouches • ${PROFILE.devouchesCount} De-vouches (${PROFILE.vouchPlatforms})`,
  },
];

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const isMobile = width < 560;

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: colors.surfaceSoft,
          borderBottomColor: colors.borderLight,
          paddingVertical: isMobile ? SPACING.sectionVerticalMobile : SPACING.sectionVerticalDesktop,
          paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop,
        },
      ]}
    >
      <View style={styles.container}>
        <SectionHeader
          eyebrow="About"
          title="About Me"
          subtitle="Proven reputation, flexible EU/NA availability, and 3 years inside the Minecraft community."
        />

        <View style={[styles.grid, isWide ? styles.gridRow : styles.gridCol]}>
          {/* Left Column: Narrative Bio + Action Buttons (from Sir_portfolio About) */}
          <RevealOnScroll
            variant="slide-left"
            delay={40}
            style={isWide ? styles.textColumn : styles.fullWidth}
          >
            <View style={styles.paragraphs}>
              <Text style={[styles.leadParagraph, { color: colors.textPrimary }]}>
                Hello! I am <Text style={{ color: colors.blueSky }}>{PROFILE.handle}</Text>, a{' '}
                16-year-old from {PROFILE.country} ({PROFILE.timezone}) specializing in Community
                Management.
              </Text>

              <Text style={[styles.paragraph, { color: colors.textSecondary }]}>
                I have{' '}
                <Text
                  style={[
                    styles.inlineHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  3 years in Minecraft{' '}
                </Text>{' '}
                and{' '}
                <Text
                  style={[
                    styles.inlineHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  2 years in Community Management{' '}
                </Text>
                , backed by{' '}
                <Text
                  style={[
                    styles.inlineHighlight,
                    { color: colors.emeraldText, backgroundColor: colors.emeraldBg },
                  ]}
                >
                  {' '}
                  55+ vouches{' '}
                </Text>{' '}
                on {PROFILE.vouchPlatforms} with{' '}
                <Text
                  style={[
                    styles.inlineHighlight,
                    { color: colors.emeraldText, backgroundColor: colors.emeraldBg },
                  ]}
                >
                  {' '}
                  0 de-vouches{' '}
                </Text>
                .
              </Text>

              {/* Timezone Callout */}
              <View
                style={[
                  styles.calloutBox,
                  {
                    backgroundColor: colors.cardBg,
                    borderColor: colors.borderMedium,
                    borderLeftColor: colors.bluePrimary,
                  },
                ]}
              >
                <View style={styles.calloutHeader}>
                  <Ionicons name="earth" size={18} color={colors.bluePrimary} />
                  <Text style={[styles.calloutQuestion, { color: colors.textPrimary }]}>
                    Managing EU/NA servers from Pakistan?
                  </Text>
                </View>
                <Text style={[styles.calloutAnswer, { color: colors.textSecondary }]}>
                  I maintain an{' '}
                  <Text style={{ fontWeight: '700', color: colors.bluePrimary }}>
                    adjusted schedule
                  </Text>
                  . I&apos;ll always be there whenever you need me :)
                </Text>
              </View>
            </View>

            <View style={styles.buttonRow}>
              <ActionButton
                label="Let's Talk"
                iconName="chatbubble-ellipses-outline"
                variant="primary"
                onPress={() => onNavigate('contact')}
              />
              <ActionButton
                label="View Experience"
                iconName="briefcase-outline"
                variant="secondary"
                onPress={() => onNavigate('experience')}
              />
            </View>
          </RevealOnScroll>

          {/* Right Column: QuickFacts Card (from Sir_portfolio) */}
          <RevealOnScroll
            variant="slide-right"
            delay={140}
            style={isWide ? styles.factsColumn : styles.fullWidth}
          >
            <HoverCard
              style={[
                styles.quickFactsCard,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <Text style={[styles.quickFactsTitle, { color: colors.textPrimary }]}>
                Quick Facts
              </Text>
              <View style={styles.factsList}>
                {QUICK_FACTS.map((fact, idx) => (
                  <View
                    key={fact.label}
                    style={[
                      styles.factRow,
                      idx > 0
                        ? { borderTopWidth: 1, borderTopColor: colors.borderLight }
                        : styles.factRowFirst,
                      idx === QUICK_FACTS.length - 1 ? styles.factRowLast : undefined,
                    ]}
                  >
                    <View style={styles.factDt}>
                      <Ionicons name={fact.icon} size={17} color={colors.bluePrimary} />
                      <Text style={[styles.factLabel, { color: colors.textMuted }]}>
                        {fact.label}
                      </Text>
                    </View>
                    <Text style={[styles.factDd, { color: colors.textPrimary }]}>
                      {fact.value}
                    </Text>
                  </View>
                ))}
              </View>
            </HoverCard>
          </RevealOnScroll>
        </View>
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
  grid: {
    gap: 28,
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  gridCol: {
    flexDirection: 'column',
  },
  textColumn: {
    flex: 1.05,
  },
  factsColumn: {
    flex: 0.95,
  },
  fullWidth: {
    width: '100%',
  },
  paragraphs: {
    gap: 16,
    marginBottom: 24,
  },
  leadParagraph: {
    fontSize: 19,
    lineHeight: 30,
    fontWeight: '700',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 27,
  },
  inlineHighlight: {
    fontWeight: '800',
  },
  calloutBox: {
    borderRadius: 14,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 16,
  },
  calloutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 5,
  },
  calloutQuestion: {
    fontSize: 14.5,
    fontWeight: '800',
    flex: 1,
  },
  calloutAnswer: {
    fontSize: 14,
    lineHeight: 21,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickFactsCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 24,
  },
  quickFactsTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
    letterSpacing: -0.2,
  },
  factsList: {},
  factRow: {
    paddingVertical: 14,
  },
  factRowFirst: {
    paddingTop: 0,
  },
  factRowLast: {
    paddingBottom: 0,
  },
  factDt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  factLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.9,
  },
  factDd: {
    paddingLeft: 25,
    fontSize: 14.5,
    fontWeight: '600',
    lineHeight: 21,
  },
});

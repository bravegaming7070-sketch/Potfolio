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
    icon: 'ribbon-outline',
    label: 'Specialty',
    value: 'Community & Executive Management',
  },
  {
    icon: 'globe-outline',
    label: 'Timezone',
    value: `${PROFILE.timezone} (${PROFILE.timezoneNote})`,
  },
  {
    icon: 'shield-checkmark-outline',
    label: 'Verified Platforms',
    value: PROFILE.vouchPlatforms,
  },
  {
    icon: 'flash-outline',
    label: 'Core Focus',
    value: 'Retention, Events, Staff & Community Growth',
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
          subtitle="Background, availability, and how I support EU & NA Minecraft servers."
        />

        <View style={[styles.grid, isWide ? styles.gridRow : styles.gridCol]}>
          {/* Left Column: Unique Human Story & EU/NA Schedule Commitment */}
          <RevealOnScroll
            variant="slide-left"
            delay={40}
            style={isWide ? styles.textColumn : styles.fullWidth}
          >
            <View style={styles.paragraphs}>
              <Text style={[styles.leadParagraph, { color: colors.textPrimary }]}>
                Hello! I am <Text style={{ color: colors.blueSky }}>{PROFILE.handle}</Text>, a{' '}
                {PROFILE.age}-year-old from {PROFILE.country} with{' '}
                <Text
                  style={[
                    styles.inlineHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  {PROFILE.minecraftYears} in Minecraft{' '}
                </Text>{' '}
                and{' '}
                <Text
                  style={[
                    styles.inlineHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  {PROFILE.managementYears} in Community Management{' '}
                </Text>
                .
              </Text>

              {/* Timezone Callout */}
              <View
                style={[
                  styles.calloutBox,
                  colors.shadowCard,
                  {
                    backgroundColor: colors.cardBg,
                    borderColor: colors.borderLight,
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
                  <Text style={{ fontWeight: '700', color: colors.blueSky }}>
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

          {/* Right Column: Non-Redundant Quick Facts */}
          <RevealOnScroll
            variant="slide-right"
            delay={120}
            style={isWide ? styles.factsColumn : styles.fullWidth}
          >
            <HoverCard style={styles.quickFactsCard}>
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
    gap: 18,
    marginBottom: 24,
  },
  leadParagraph: {
    fontSize: 18.5,
    lineHeight: 30,
    fontWeight: '700',
  },
  inlineHighlight: {
    fontWeight: '800',
  },
  calloutBox: {
    borderRadius: 15,
    borderWidth: 1.5,
    borderLeftWidth: 4,
    padding: 18,
  },
  calloutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  calloutQuestion: {
    fontSize: 15,
    fontWeight: '800',
    flex: 1,
  },
  calloutAnswer: {
    fontSize: 14.5,
    lineHeight: 22,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickFactsCard: {
    borderRadius: 18,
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

import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PROFILE } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

const ABOUT_FACTS: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  highlight?: boolean;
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
    value: 'Adjusted & Always Available',
    highlight: true,
  },
  {
    icon: 'cube-outline',
    label: 'Experience',
    value: `${PROFILE.minecraftYears} MC • ${PROFILE.managementYears} Mgmt`,
  },
  {
    icon: 'shield-checkmark-outline',
    label: 'Reputation',
    value: `${PROFILE.vouchesCount}+ Vouches • ${PROFILE.devouchesCount} De-vouches`,
    highlight: true,
  },
  {
    icon: 'ribbon-outline',
    label: 'Verified On',
    value: PROFILE.vouchPlatforms,
  },
];

export function AboutSection() {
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
          eyebrow="About Me"
          title="Who I Am & Why Owners Trust Me"
          subtitle="Proven reputation, flexible EU/NA availability, and 3 years inside the Minecraft community."
        />

        <View style={[styles.grid, isWide ? styles.gridRow : styles.gridCol]}>
          {/* Concise Bio Card */}
          <RevealOnScroll
            variant="slide-left"
            delay={50}
            style={isWide ? styles.bioCol : styles.fullWidth}
          >
            <View
              style={[
                styles.bioCard,
                SHADOWS.card,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <View
                style={[
                  styles.bioTopTag,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderMedium,
                  },
                ]}
              >
                <Ionicons name="sparkles" size={14} color={colors.bluePrimary} />
                <Text style={[styles.bioTopTagText, { color: colors.bluePrimary }]}>
                  Community Management Specialist
                </Text>
              </View>

              <Text style={[styles.bioParagraph, { color: colors.textSecondary }]}>
                Hello! I am{' '}
                <Text
                  style={[
                    styles.badgeHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  {PROFILE.handle}{' '}
                </Text>
                , a <Text style={{ fontWeight: '700', color: colors.textPrimary }}>16-year-old</Text> from{' '}
                <Text style={{ fontWeight: '700', color: colors.textPrimary }}>Pakistan</Text> (
                <Text
                  style={[
                    styles.badgeHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  GMT +5{' '}
                </Text>
                ), specializing in{' '}
                <Text style={{ fontWeight: '700', color: colors.bluePrimary }}>
                  Community Management
                </Text>
                .
              </Text>

              <Text style={[styles.bioParagraph, { color: colors.textSecondary }]}>
                <Text
                  style={[
                    styles.badgeHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  3 years in Minecraft{' '}
                </Text>{' '}
                and{' '}
                <Text
                  style={[
                    styles.badgeHighlight,
                    { color: colors.blueSoftText, backgroundColor: colors.blueSoftBg },
                  ]}
                >
                  {' '}
                  1 year in Community Management{' '}
                </Text>
                , backed by{' '}
                <Text
                  style={[
                    styles.badgeHighlight,
                    { color: colors.emeraldText, backgroundColor: colors.emeraldBg },
                  ]}
                >
                  {' '}
                  55+ vouches{' '}
                </Text>{' '}
                on{' '}
                <Text style={{ fontWeight: '700', color: colors.bluePrimary }}>
                  OwnersUnited &amp; OwnersAlliance
                </Text>{' '}
                with{' '}
                <Text
                  style={[
                    styles.badgeHighlight,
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
                    backgroundColor: colors.surfaceSoft,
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
          </RevealOnScroll>

          {/* Highlight Facts Grid */}
          <View style={isWide ? styles.factsCol : styles.fullWidth}>
            <View style={styles.factsGrid}>
              {ABOUT_FACTS.map((fact, index) => (
                <RevealOnScroll
                  key={fact.label}
                  variant="fade-up"
                  delay={80 + index * 65}
                  style={isMobile ? styles.factWrapperFull : styles.factWrapperHalf}
                >
                  <HoverCard
                    style={[
                      styles.factCard,
                      {
                        backgroundColor: fact.highlight ? colors.surfaceTint : colors.cardBg,
                        borderColor: fact.highlight ? colors.borderMedium : colors.borderLight,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.factIconBox,
                        {
                          backgroundColor: fact.highlight
                            ? colors.bluePrimary
                            : colors.blueSoftBg,
                        },
                      ]}
                    >
                      <Ionicons
                        name={fact.icon}
                        size={19}
                        color={fact.highlight ? colors.white : colors.bluePrimary}
                      />
                    </View>
                    <Text style={[styles.factLabel, { color: colors.textMuted }]}>
                      {fact.label}
                    </Text>
                    <Text style={[styles.factValue, { color: colors.textPrimary }]}>
                      {fact.value}
                    </Text>
                  </HoverCard>
                </RevealOnScroll>
              ))}
            </View>
          </View>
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
    gap: 24,
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  gridCol: {
    flexDirection: 'column',
  },
  bioCol: {
    flex: 1.05,
  },
  factsCol: {
    flex: 1,
  },
  fullWidth: {
    width: '100%',
  },
  bioCard: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 24,
    height: '100%',
    justifyContent: 'space-between',
  },
  bioTopTag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },
  bioTopTagText: {
    fontSize: 12,
    fontWeight: '700',
  },
  bioParagraph: {
    fontSize: 15.5,
    lineHeight: 26,
    marginBottom: 14,
  },
  badgeHighlight: {
    fontWeight: '800',
  },
  calloutBox: {
    marginTop: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 15,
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
  factsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 13,
  },
  factWrapperHalf: {
    flexBasis: '47%',
    flexGrow: 1,
  },
  factWrapperFull: {
    width: '100%',
  },
  factCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    minHeight: 120,
  },
  factIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  factLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  factValue: {
    fontSize: 14.5,
    fontWeight: '800',
    lineHeight: 20,
  },
});

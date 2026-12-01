import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SERVICES, SectionId } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from '../components/ActionButton';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

interface ServicesSectionProps {
  onNavigate: (id: SectionId) => void;
}

const CORE_SPECIALTIES = [
  'Daily / Weekly Keyalls',
  'Giveaway Operations',
  'Community Events',
  'Active Chat Culture',
  'Staff Management',
  'Plugin Configuration',
  'Discord Moderation',
  'EU / NA Coverage',
];

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 960;
  const isTablet = width >= 620 && width < 960;
  const isMobile = width < 560;

  const cardBasis = isDesktop ? '31.5%' : isTablet ? '48%' : '100%';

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
          eyebrow="What I Offer"
          title="What do I offer as Community Manager?"
          subtitle="Focused daily operations, retention events, and basic server configuration."
        />

        <View style={styles.grid}>
          {SERVICES.map((service, index) => (
            <RevealOnScroll
              key={service.id}
              variant="fade-up"
              delay={index * 70}
              style={{ flexBasis: cardBasis, flexGrow: 1 }}
            >
              <HoverCard
                style={[
                  styles.serviceCard,
                  {
                    backgroundColor: colors.cardBg,
                    borderColor: colors.borderLight,
                  },
                ]}
              >
                <View style={styles.cardTopRow}>
                  <View
                    style={[
                      styles.iconCircle,
                      {
                        backgroundColor: colors.blueSoftBg,
                        borderColor: colors.borderMedium,
                      },
                    ]}
                  >
                    <Ionicons name={service.iconName} size={21} color={colors.bluePrimary} />
                  </View>
                  <View
                    style={[
                      styles.tagPill,
                      {
                        backgroundColor: colors.cyanSoftBg,
                        borderColor: colors.borderMedium,
                      },
                    ]}
                  >
                    <Text style={[styles.tagText, { color: colors.cyanSoftText }]}>
                      {service.highlightTag}
                    </Text>
                  </View>
                </View>

                <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
                  {service.title}
                </Text>
                <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
                  {service.description}
                </Text>
              </HoverCard>
            </RevealOnScroll>
          ))}
        </View>

        {/* Core Specialties Chip Group (inspired by Sir_portfolio TechStack) */}
        <RevealOnScroll variant="fade-up" delay={120}>
          <View
            style={[
              styles.specialtiesBox,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.borderLight,
              },
            ]}
          >
            <Text style={[styles.specialtiesTitle, { color: colors.textPrimary }]}>
              Core Specialties &amp; Tools
            </Text>
            <View style={styles.chipRow}>
              {CORE_SPECIALTIES.map((tag) => (
                <View
                  key={tag}
                  style={[
                    styles.specChip,
                    {
                      backgroundColor: colors.surfaceSoft,
                      borderColor: colors.borderMedium,
                    },
                  ]}
                >
                  <Text style={[styles.specChipText, { color: colors.blueSoftText }]}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        </RevealOnScroll>

        {/* "And much more..." Highlight Strip */}
        <RevealOnScroll variant="zoom-in" delay={150}>
          <View
            style={[
              styles.moreBanner,
              SHADOWS.card,
              { backgroundColor: colors.bluePrimary },
            ]}
          >
            <View style={styles.moreLeft}>
              <View style={styles.moreBadge}>
                <Ionicons name="add-circle" size={16} color={colors.white} />
                <Text style={styles.moreBadgeText}>And Much More...</Text>
              </View>
              <Text style={styles.moreTitle}>
                Custom moderation, staff support &amp; launch hype tailored to your server.
              </Text>
            </View>
            <ActionButton
              label="Discuss Your Server"
              iconName="arrow-forward"
              variant="primary"
              onPress={() => onNavigate('contact')}
            />
          </View>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 20,
  },
  serviceCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 20,
    minHeight: 164,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 6,
    lineHeight: 23,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 21,
  },
  specialtiesBox: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 20,
    marginBottom: 20,
  },
  specialtiesTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  specChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  specChipText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  moreBanner: {
    borderRadius: 18,
    padding: 22,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 18,
  },
  moreLeft: {
    flex: 1,
    minWidth: 250,
  },
  moreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    marginBottom: 8,
  },
  moreBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  moreTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 25,
  },
});

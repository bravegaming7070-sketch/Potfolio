import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SERVICES, SectionId } from '../data/portfolioData';
import { SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from '../components/ActionButton';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

interface ServicesSectionProps {
  onNavigate: (id: SectionId) => void;
}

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
          backgroundColor: colors.canvas,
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
              <HoverCard style={styles.serviceCard}>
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
                        backgroundColor: colors.blueSoftBg,
                        borderColor: colors.borderMedium,
                      },
                    ]}
                  >
                    <Text style={[styles.tagText, { color: colors.blueSoftText }]}>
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

        {/* Unified Card Scheme for "And Much More..." Banner */}
        <RevealOnScroll variant="zoom-in" delay={140}>
          <HoverCard style={styles.moreBanner}>
            <View style={styles.moreContent}>
              <View style={styles.moreLeft}>
                <View
                  style={[
                    styles.moreBadge,
                    {
                      backgroundColor: colors.blueSoftBg,
                      borderColor: colors.borderMedium,
                    },
                  ]}
                >
                  <Ionicons name="add-circle" size={16} color={colors.bluePrimary} />
                  <Text style={[styles.moreBadgeText, { color: colors.blueSoftText }]}>
                    And Much More...
                  </Text>
                </View>
                <Text style={[styles.moreTitle, { color: colors.textPrimary }]}>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 20,
  },
  serviceCard: {
    borderRadius: 16,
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
  moreBanner: {
    borderRadius: 18,
    padding: 22,
  },
  moreContent: {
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
    borderWidth: 1,
    marginBottom: 8,
  },
  moreBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  moreTitle: {
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 25,
  },
});

import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PROFILE, SectionId } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from '../components/ActionButton';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

interface PaymentSectionProps {
  onNavigate: (id: SectionId) => void;
}

const INCLUDED_HIGHLIGHTS = [
  'Daily / Weekly Keyalls, Events & Giveaways',
  'Active Discord & In-Game Community Culture',
  'Adjusted EU / NA Schedule (GMT +5)',
  'Basic Config, Ideas & 55+ Verified Vouches',
];

export function PaymentSection({ onNavigate }: PaymentSectionProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= 880;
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
          eyebrow="Payment & Rates"
          title="How much do I charge?"
          subtitle="Transparent monthly pricing scaled around your server's size and daily workload."
        />

        {/* Signature CallToAction Glowing Panel (from Sir_portfolio) */}
        <RevealOnScroll variant="zoom-in" delay={60}>
          <View
            style={[
              styles.panel,
              SHADOWS.cardHover,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.borderMedium,
              },
            ]}
          >
            {/* Blurred Decorative Corner Glow */}
            <View
              pointerEvents="none"
              style={[styles.cornerGlow, { backgroundColor: colors.bluePrimary }]}
            />
            <View
              pointerEvents="none"
              style={[styles.cornerGlowLeft, { backgroundColor: colors.blueSky }]}
            />

            <View style={[styles.panelInner, isWide ? styles.rowWide : styles.colNarrow]}>
              {/* Left Side: Price + Crypto Payment Pill */}
              <View style={styles.rateCol}>
                <View
                  style={[
                    styles.rateBadge,
                    {
                      backgroundColor: colors.blueSoftBg,
                      borderColor: colors.borderMedium,
                    },
                  ]}
                >
                  <Ionicons name="pricetag" size={14} color={colors.bluePrimary} />
                  <Text style={[styles.rateBadgeText, { color: colors.blueSoftText }]}>
                    Monthly Retainer
                  </Text>
                </View>

                <View style={styles.priceRow}>
                  <Text
                    style={[
                      styles.priceValue,
                      { color: colors.bluePrimary },
                      isMobile ? styles.priceValueMobile : undefined,
                    ]}
                  >
                    €50–75
                  </Text>
                  <Text style={[styles.priceUnit, { color: colors.textSecondary }]}>/ month</Text>
                </View>

                <Text style={[styles.priceDescription, { color: colors.textSecondary }]}>
                  {PROFILE.pricingSummary}
                </Text>

                <View
                  style={[
                    styles.cryptoCard,
                    {
                      backgroundColor: colors.surfaceSoft,
                      borderColor: colors.borderMedium,
                    },
                  ]}
                >
                  <View style={[styles.cryptoIcon, { backgroundColor: colors.bluePrimary }]}>
                    <Ionicons name="logo-bitcoin" size={20} color={colors.white} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.cryptoLabel, { color: colors.textMuted }]}>
                      Payment Method
                    </Text>
                    <Text style={[styles.cryptoValue, { color: colors.textPrimary }]}>
                      {PROFILE.paymentMethod}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.cryptoPill,
                      { backgroundColor: colors.cardBg, borderColor: colors.borderMedium },
                    ]}
                  >
                    <Text style={[styles.cryptoPillText, { color: colors.bluePrimary }]}>
                      Crypto Only
                    </Text>
                  </View>
                </View>
              </View>

              {/* Right Side: Let's Work Together CTA + Checklist */}
              <View
                style={[
                  styles.ctaCol,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderLight,
                  },
                  isWide ? styles.ctaColWide : styles.ctaColNarrow,
                ]}
              >
                <Text style={[styles.ctaTitle, { color: colors.textPrimary }]}>
                  Let&apos;s work together!
                </Text>
                <Text style={[styles.ctaSubtitle, { color: colors.textSecondary }]}>
                  Have a Minecraft server or network ready to scale? Reach out anytime.
                </Text>

                <View style={styles.checklist}>
                  {INCLUDED_HIGHLIGHTS.map((item) => (
                    <View key={item} style={styles.checkRow}>
                      <View style={[styles.checkIcon, { backgroundColor: colors.bluePrimary }]}>
                        <Ionicons name="checkmark" size={13} color={colors.white} />
                      </View>
                      <Text style={[styles.checkText, { color: colors.textPrimary }]}>{item}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.ctaButtonRow}>
                  <ActionButton
                    label="Contact Me"
                    iconName="mail-outline"
                    variant="primary"
                    onPress={() => onNavigate('contact')}
                  />
                  <ActionButton
                    label="View Experience"
                    iconName="layers-outline"
                    variant="secondary"
                    onPress={() => onNavigate('experience')}
                  />
                </View>
              </View>
            </View>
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
  panel: {
    borderRadius: 24,
    borderWidth: 1.5,
    overflow: 'hidden',
    position: 'relative',
  },
  cornerGlow: {
    position: 'absolute',
    top: -70,
    right: -70,
    width: 240,
    height: 240,
    borderRadius: 120,
    opacity: 0.14,
  },
  cornerGlowLeft: {
    position: 'absolute',
    bottom: -80,
    left: -70,
    width: 210,
    height: 210,
    borderRadius: 105,
    opacity: 0.1,
  },
  panelInner: {
    width: '100%',
  },
  rowWide: {
    flexDirection: 'row',
  },
  colNarrow: {
    flexDirection: 'column',
  },
  rateCol: {
    flex: 1.05,
    padding: 30,
    justifyContent: 'space-between',
  },
  rateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 16,
  },
  rateBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 10,
  },
  priceValue: {
    fontSize: 50,
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  priceValueMobile: {
    fontSize: 40,
  },
  priceUnit: {
    fontSize: 18,
    fontWeight: '700',
  },
  priceDescription: {
    fontSize: 15.5,
    lineHeight: 24,
    marginBottom: 22,
  },
  cryptoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  cryptoIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cryptoLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  cryptoValue: {
    fontSize: 16.5,
    fontWeight: '800',
    marginTop: 2,
  },
  cryptoPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  cryptoPillText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  ctaCol: {
    flex: 1,
    padding: 30,
    justifyContent: 'space-between',
  },
  ctaColWide: {
    borderLeftWidth: 1,
  },
  ctaColNarrow: {
    borderTopWidth: 1,
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  ctaSubtitle: {
    fontSize: 14.5,
    lineHeight: 21,
    marginBottom: 18,
  },
  checklist: {
    gap: 11,
    marginBottom: 22,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    lineHeight: 20,
  },
  ctaButtonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
});

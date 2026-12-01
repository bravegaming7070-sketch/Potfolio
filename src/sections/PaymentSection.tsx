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
          backgroundColor: colors.paymentSectionBg,
          borderBottomColor: colors.paymentSectionBorder,
          paddingVertical: isMobile ? SPACING.sectionVerticalMobile : SPACING.sectionVerticalDesktop,
          paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop,
        },
      ]}
    >
      <View style={styles.orbRight} pointerEvents="none" />
      <View style={styles.orbLeft} pointerEvents="none" />

      <View style={styles.container}>
        <SectionHeader
          eyebrow="Payment & Rates"
          title="How much do I charge?"
          subtitle="Transparent monthly pricing based on server scale and workload."
          dark
        />

        <RevealOnScroll variant="zoom-in" delay={80}>
          <View
            style={[
              styles.pricingShell,
              SHADOWS.cardHover,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.blueBright,
              },
              isWide ? styles.rowWide : styles.colNarrow,
            ]}
          >
            {/* Left Side: Highlighted Rate & Crypto Method */}
            <View style={[styles.ratePane, { backgroundColor: colors.cardBg }]}>
              <View
                style={[
                  styles.rateTag,
                  {
                    backgroundColor: colors.blueSoftBg,
                    borderColor: colors.borderMedium,
                  },
                ]}
              >
                <Ionicons name="pricetag" size={14} color={colors.bluePrimary} />
                <Text style={[styles.rateTagText, { color: colors.bluePrimary }]}>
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
                  styles.paymentMethodBox,
                  {
                    backgroundColor: colors.surfaceTint,
                    borderColor: colors.borderMedium,
                  },
                ]}
              >
                <View style={[styles.cryptoIconBox, { backgroundColor: colors.bluePrimary }]}>
                  <Ionicons name="logo-bitcoin" size={22} color={colors.white} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.paymentMethodLabel, { color: colors.textMuted }]}>
                    Payment Method
                  </Text>
                  <Text style={[styles.paymentMethodValue, { color: colors.textPrimary }]}>
                    {PROFILE.paymentMethod}
                  </Text>
                </View>
                <View
                  style={[
                    styles.cryptoPill,
                    {
                      backgroundColor: colors.cardBg,
                      borderColor: colors.borderMedium,
                    },
                  ]}
                >
                  <Text style={[styles.cryptoPillText, { color: colors.bluePrimary }]}>
                    Crypto Only
                  </Text>
                </View>
              </View>
            </View>

            {/* Right Side: Concise Inclusions + CTA */}
            <View
              style={[
                styles.inclusionsPane,
                {
                  backgroundColor: colors.surfaceSoft,
                  borderColor: colors.borderLight,
                },
                isWide ? styles.inclusionsPaneWide : styles.inclusionsPaneNarrow,
              ]}
            >
              <Text style={[styles.inclusionsHeading, { color: colors.textPrimary }]}>
                Included Value
              </Text>
              <View style={styles.checklist}>
                {INCLUDED_HIGHLIGHTS.map((item) => (
                  <View key={item} style={styles.checkRow}>
                    <View style={[styles.checkIcon, { backgroundColor: colors.bluePrimary }]}>
                      <Ionicons name="checkmark" size={14} color={colors.white} />
                    </View>
                    <Text style={[styles.checkText, { color: colors.textPrimary }]}>{item}</Text>
                  </View>
                ))}
              </View>

              <ActionButton
                label="Book _IDK for Your Server"
                iconName="rocket-outline"
                variant="primary"
                onPress={() => onNavigate('contact')}
              />
            </View>
          </View>
        </RevealOnScroll>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    overflow: 'hidden',
    borderBottomWidth: 1,
  },
  orbRight: {
    position: 'absolute',
    top: -110,
    right: -90,
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: 'rgba(37, 99, 235, 0.24)',
  },
  orbLeft: {
    position: 'absolute',
    bottom: -120,
    left: -100,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: 'rgba(14, 165, 233, 0.14)',
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth,
    alignSelf: 'center',
  },
  pricingShell: {
    borderRadius: 24,
    borderWidth: 2,
    overflow: 'hidden',
  },
  rowWide: {
    flexDirection: 'row',
  },
  colNarrow: {
    flexDirection: 'column',
  },
  ratePane: {
    flex: 1.1,
    padding: 28,
    justifyContent: 'space-between',
  },
  rateTag: {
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
  rateTagText: {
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
  paymentMethodBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 14,
    borderRadius: 15,
    borderWidth: 1.5,
  },
  cryptoIconBox: {
    width: 42,
    height: 42,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentMethodLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  paymentMethodValue: {
    fontSize: 17,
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
  inclusionsPane: {
    flex: 0.95,
    padding: 28,
    justifyContent: 'space-between',
  },
  inclusionsPaneWide: {
    borderLeftWidth: 1,
  },
  inclusionsPaneNarrow: {
    borderTopWidth: 1,
  },
  inclusionsHeading: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 14,
  },
  checklist: {
    gap: 12,
    marginBottom: 24,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  checkIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    fontSize: 14.5,
    fontWeight: '600',
    flex: 1,
    lineHeight: 20,
  },
});

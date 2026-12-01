import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PROFILE, SectionId } from '../data/portfolioData';
import { SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { openSafeExternalUrl } from '../utils/safeLinks';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

interface SocialsSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function SocialsSection({ onNavigate }: SocialsSectionProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 940;
  const isTablet = width >= 580 && width < 940;
  const isMobile = width < 560;

  const basis = isDesktop ? '23%' : isTablet ? '47.5%' : '100%';

  const cards: {
    id: string;
    label: string;
    handle: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    onPress?: () => void;
  }[] = [
    {
      id: 'discord',
      label: 'Discord',
      handle: PROFILE.discordUsername,
      description: `ID: ${PROFILE.discordId}`,
      icon: 'logo-discord',
      onPress: () => openSafeExternalUrl(`https://discord.com/users/${PROFILE.discordId}`),
    },
    {
      id: 'email',
      label: 'Email',
      handle: PROFILE.email,
      description: 'Send a direct message',
      icon: 'mail',
      onPress: () => onNavigate('contact'),
    },
    {
      id: 'ownersunited',
      label: 'OwnersUnited',
      handle: '55+ Verified Vouches',
      description: 'Trusted community manager',
      icon: 'shield-checkmark',
    },
    {
      id: 'ownersalliance',
      label: 'OwnersAlliance',
      handle: '0 De-vouches',
      description: '100% clean track record',
      icon: 'ribbon',
    },
  ];

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: colors.canvas,
          borderBottomColor: colors.borderLight,
          paddingVertical: isMobile ? 48 : 64,
          paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop,
        },
      ]}
    >
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Let's Connect"
          title="Find Me Online"
          subtitle="Direct channels and verified vouch platforms."
        />

        <View style={styles.grid}>
          {cards.map((item, idx) => (
            <RevealOnScroll
              key={item.id}
              variant="fade-up"
              delay={idx * 75}
              style={{ flexBasis: basis, flexGrow: 1 }}
            >
              <HoverCard
                onPress={item.onPress}
                style={[
                  styles.socialCard,
                  {
                    backgroundColor: colors.cardBg,
                    borderColor: colors.borderLight,
                  },
                ]}
              >
                <View style={styles.cardTop}>
                  <View style={[styles.iconTile, { backgroundColor: colors.blueSoftBg }]}>
                    <Ionicons name={item.icon} size={20} color={colors.bluePrimary} />
                  </View>
                  {item.onPress ? (
                    <Ionicons name="arrow-forward" size={16} color={colors.textMuted} />
                  ) : (
                    <Ionicons name="checkmark-circle" size={16} color={colors.emeraldDot} />
                  )}
                </View>

                <Text style={[styles.cardLabel, { color: colors.textMuted }]}>{item.label}</Text>
                <Text
                  numberOfLines={1}
                  style={[styles.cardHandle, { color: colors.textPrimary }]}
                >
                  {item.handle}
                </Text>
                <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>
                  {item.description}
                </Text>
              </HoverCard>
            </RevealOnScroll>
          ))}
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  socialCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 20,
    minHeight: 156,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  iconTile: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  cardHandle: {
    fontSize: 15.5,
    fontWeight: '800',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
});

import React from 'react';
import {
  Image,
  ImageStyle,
  Platform,
  StyleSheet,
  Text,
  TextStyle,
  View,
  useWindowDimensions,
} from 'react-native';
import { AVATAR_SOURCE, NAV_ITEMS, PROFILE, SectionId } from '../data/portfolioData';
import { SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { ActionButton } from './ActionButton';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
  onScrollTop: () => void;
}

export function Footer({ onNavigate, onScrollTop }: FooterProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isMobile = width < 640;

  return (
    <View
      style={[
        styles.footer,
        {
          backgroundColor: colors.canvas,
          paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop,
        },
      ]}
    >
      <View style={styles.container}>
        <View style={styles.topRow}>
          <View style={styles.brandCol}>
            <View style={styles.brandRow}>
              <View style={[styles.avatarWrap, { borderColor: colors.bluePrimary }]}>
                <Image
                  source={AVATAR_SOURCE}
                  style={[
                    styles.avatarImg,
                    Platform.OS === 'web'
                      ? ({ imageRendering: 'pixelated' } as unknown as ImageStyle)
                      : undefined,
                  ]}
                />
              </View>
              <Text style={[styles.brandName, { color: colors.textPrimary }]}>
                {PROFILE.handle}
              </Text>
              <View style={[styles.tzPill, { backgroundColor: colors.blueSoftBg }]}>
                <Text style={[styles.tzText, { color: colors.bluePrimary }]}>
                  {PROFILE.timezone}
                </Text>
              </View>
            </View>
            <Text style={[styles.tagline, { color: colors.textSecondary }]}>
              Minecraft Community &amp; Executive Manager • 55+ Vouches • 0 De-vouches
            </Text>
          </View>

          <View style={styles.actionsCol}>
            <ActionButton
              label="Back to Top"
              iconName="arrow-up"
              variant="secondary"
              compact
              onPress={onScrollTop}
            />
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

        <View style={styles.bottomRow}>
          <Text style={[styles.copyText, { color: colors.textMuted }]}>
            Discord: {PROFILE.discordUsername} • Email: {PROFILE.email}
          </Text>
          <View style={styles.miniNav}>
            {NAV_ITEMS.map((item) => (
              <Text
                key={item.id}
                onPress={() => onNavigate(item.id)}
                style={[
                  styles.miniLink,
                  { color: colors.bluePrimary },
                  Platform.OS === 'web'
                    ? ({ cursor: 'pointer' } as unknown as TextStyle)
                    : undefined,
                ]}
              >
                {item.label}
              </Text>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 30,
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth,
    alignSelf: 'center',
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  brandCol: {
    gap: 6,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarWrap: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  brandName: {
    fontSize: 18,
    fontWeight: '800',
  },
  tzPill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  tzText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  tagline: {
    fontSize: 13.5,
  },
  actionsCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    marginVertical: 18,
  },
  bottomRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  copyText: {
    fontSize: 13,
    fontWeight: '600',
  },
  miniNav: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  miniLink: {
    fontSize: 13,
    fontWeight: '700',
  },
});

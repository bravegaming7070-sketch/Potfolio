import React from 'react';
import {
  Image,
  ImageStyle,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AVATAR_SOURCE, NAV_ITEMS, PROFILE, SectionId } from '../data/portfolioData';
import { SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { openSafeExternalUrl } from '../utils/safeLinks';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
  onScrollTop: () => void;
}

export function Footer({ onNavigate, onScrollTop }: FooterProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isMobile = width < 640;
  const currentYear = new Date().getFullYear();

  return (
    <View
      style={[
        styles.footer,
        {
          backgroundColor: colors.canvas,
          paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop,
          paddingBottom: isMobile ? 78 : 34,
        },
      ]}
    >
      <View style={styles.container}>
        <View style={styles.topArea}>
          {/* Brand (from Sir_portfolio Footer) */}
          <Pressable
            onPress={onScrollTop}
            accessibilityRole="button"
            style={[
              styles.brand,
              Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
            ]}
          >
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
            <View>
              <Text style={[styles.brandName, { color: colors.textPrimary }]}>
                {PROFILE.handle}
                <Text style={{ color: colors.blueSky }}>.</Text>
              </Text>
              <Text style={[styles.brandHeadline, { color: colors.textSecondary }]}>
                Minecraft Community Manager &amp; Executive
              </Text>
            </View>
          </Pressable>

          {/* Quick Links */}
          <View style={[styles.linksRow, isMobile ? styles.linksRowMobile : undefined]}>
            {NAV_ITEMS.map((item) => (
              <Text
                key={item.id}
                onPress={() => onNavigate(item.id)}
                style={[
                  styles.navLink,
                  { color: colors.textSecondary },
                  Platform.OS === 'web'
                    ? ({ cursor: 'pointer' } as unknown as TextStyle)
                    : undefined,
                ]}
              >
                {item.label}
              </Text>
            ))}
          </View>

          {/* Social Icon Links */}
          <View style={styles.socialsRow}>
            <Pressable
              onPress={() => openSafeExternalUrl(`https://discord.com/users/${PROFILE.discordId}`)}
              accessibilityRole="button"
              accessibilityLabel="Discord Profile"
              style={[
                styles.socialCircle,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderMedium,
                },
                Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
              ]}
            >
              <Ionicons name="logo-discord" size={18} color={colors.bluePrimary} />
            </Pressable>
            <Pressable
              onPress={() => onNavigate('contact')}
              accessibilityRole="button"
              accessibilityLabel="Contact via Email"
              style={[
                styles.socialCircle,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderMedium,
                },
                Platform.OS === 'web' ? ({ cursor: 'pointer' } as unknown as ViewStyle) : undefined,
              ]}
            >
              <Ionicons name="mail" size={18} color={colors.bluePrimary} />
            </Pressable>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

        <View style={styles.bottomRow}>
          <Text style={[styles.copyright, { color: colors.textMuted }]}>
            © {currentYear} {PROFILE.handle}. All rights reserved. • {PROFILE.timezone} (EU/NA
            Adjusted)
          </Text>
          <Text style={[styles.copyright, { color: colors.textMuted }]}>
            Discord: {PROFILE.discordUsername} • Email: {PROFILE.email}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 34,
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth,
    alignSelf: 'center',
  },
  topArea: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarWrap: {
    width: 42,
    height: 42,
    borderRadius: 11,
    borderWidth: 2,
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
  brandHeadline: {
    fontSize: 13,
    marginTop: 2,
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
    maxWidth: '100%',
    flexShrink: 1,
  },
  linksRowMobile: {
    gap: 12,
    width: '100%',
  },
  navLink: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  socialsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  socialCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    marginVertical: 20,
  },
  bottomRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  copyright: {
    fontSize: 12.5,
    fontWeight: '500',
  },
});

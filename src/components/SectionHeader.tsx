import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { RevealOnScroll } from './RevealOnScroll';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
  dark = false,
}: SectionHeaderProps) {
  const { colors } = useTheme();

  return (
    <RevealOnScroll variant="fade-up" distance={22}>
      <View style={[styles.wrapper, centered ? styles.centered : undefined]}>
        <View
          style={[
            styles.eyebrowBadge,
            dark
              ? {
                  backgroundColor: 'rgba(37, 99, 235, 0.24)',
                  borderColor: 'rgba(96, 165, 250, 0.35)',
                }
              : {
                  backgroundColor: colors.blueSoftBg,
                  borderColor: colors.borderMedium,
                },
          ]}
        >
          <View
            style={[
              styles.eyebrowDot,
              { backgroundColor: dark ? colors.blueSky : colors.bluePrimary },
            ]}
          />
          <Text
            style={[
              styles.eyebrowText,
              { color: dark ? '#93C5FD' : colors.blueSoftText },
            ]}
          >
            {eyebrow}
          </Text>
        </View>
        <Text
          style={[
            styles.title,
            centered ? styles.textCenter : undefined,
            { color: dark ? '#F8FBFF' : colors.textPrimary },
          ]}
        >
          {title}
        </Text>
        <View style={[styles.accentRule, centered ? styles.ruleCentered : undefined]}>
          <View style={[styles.ruleMain, { backgroundColor: colors.bluePrimary }]} />
          <View style={[styles.ruleDot, { backgroundColor: colors.blueSky }]} />
        </View>
        {subtitle ? (
          <Text
            style={[
              styles.subtitle,
              centered ? styles.textCenter : undefined,
              { color: dark ? '#B8CEEF' : colors.textSecondary },
            ]}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </RevealOnScroll>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 30,
  },
  centered: {
    alignItems: 'center',
  },
  eyebrowBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 12,
  },
  eyebrowDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  eyebrowText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 31,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 38,
  },
  textCenter: {
    textAlign: 'center',
  },
  accentRule: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 11,
    marginBottom: 12,
  },
  ruleCentered: {
    justifyContent: 'center',
  },
  ruleMain: {
    width: 48,
    height: 4,
    borderRadius: 4,
  },
  ruleDot: {
    width: 10,
    height: 4,
    borderRadius: 4,
  },
  subtitle: {
    fontSize: 15.5,
    lineHeight: 24,
    maxWidth: 640,
  },
});

import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  EXPERIENCES,
  EXPERIENCE_FILTERS,
  ExperienceCategory,
  ExperienceItem,
} from '../data/portfolioData';
import { SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export function ExperienceSection() {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 960;
  const isTablet = width >= 600 && width < 960;
  const isMobile = width < 560;

  const [selectedFilter, setSelectedFilter] = useState<ExperienceCategory>('all');
  const filterTransition = useRef(new Animated.Value(1)).current;

  const filteredItems =
    selectedFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === selectedFilter);

  const handleFilterChange = (category: ExperienceCategory) => {
    if (category === selectedFilter) return;
    filterTransition.setValue(0.15);
    setSelectedFilter(category);
  };

  useEffect(() => {
    Animated.timing(filterTransition, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  }, [selectedFilter, filterTransition]);

  const cardBasis = isDesktop ? '23%' : isTablet ? '47.5%' : '100%';

  const getBadgeStyle = (item: ExperienceItem) => {
    if (item.isOrigin) {
      return {
        bg: colors.goldBg,
        border: colors.goldBorder,
        text: colors.goldText,
        icon: 'star' as const,
      };
    }
    if (item.category === 'executive') {
      return {
        bg: colors.blueSoftBg,
        border: colors.borderMedium,
        text: colors.bluePrimary,
        icon: 'shield' as const,
      };
    }
    if (item.category === 'staff_manager') {
      return {
        bg: colors.emeraldBg,
        border: colors.emeraldBorder,
        text: colors.emeraldText,
        icon: 'people-circle' as const,
      };
    }
    if (item.category === 'general_manager') {
      return {
        bg: colors.cyanSoftBg,
        border: colors.borderMedium,
        text: colors.cyanSoftText,
        icon: 'briefcase' as const,
      };
    }
    return {
      bg: colors.surfaceSoft,
      border: colors.borderLight,
      text: colors.textSecondary,
      icon: 'people' as const,
    };
  };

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
          eyebrow="Track Record"
          title="My Experience"
          subtitle="16 servers managed — from Community Manager Assistant at MinePvP to Executive, General, and Staff Management."
        />

        {/* Role Filter Bar */}
        <RevealOnScroll variant="fade-up" delay={40}>
          <View style={styles.filterRow}>
            {EXPERIENCE_FILTERS.map((filter) => {
              const active = selectedFilter === filter.key;
              return (
                <Pressable
                  key={filter.key}
                  onPress={() => handleFilterChange(filter.key)}
                  style={[
                    styles.filterPill,
                    {
                      backgroundColor: active ? colors.buttonPrimary : colors.cardBg,
                      borderColor: active ? colors.buttonPrimary : colors.borderLight,
                    },
                    Platform.OS === 'web'
                      ? ({
                          cursor: 'pointer',
                          transitionProperty: 'background-color, border-color, transform',
                          transitionDuration: '160ms',
                        } as unknown as ViewStyle)
                      : undefined,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      { color: active ? colors.white : colors.textSecondary },
                    ]}
                  >
                    {filter.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </RevealOnScroll>

        {/* Animated Grid of Servers */}
        <Animated.View
          style={[
            styles.grid,
            {
              opacity: filterTransition,
              transform: [
                {
                  translateY: filterTransition.interpolate({
                    inputRange: [0.15, 1],
                    outputRange: [12, 0],
                  }),
                },
              ],
            },
          ]}
        >
          {filteredItems.map((item, idx) => {
            const badge = getBadgeStyle(item);
            const isExec = item.category === 'executive';
            const isStaff = item.category === 'staff_manager';

            return (
              <RevealOnScroll
                key={item.id}
                variant="fade-up"
                delay={Math.min(idx * 40, 320)}
                style={{ flexBasis: cardBasis, flexGrow: 1 }}
              >
                <HoverCard
                  style={[
                    styles.expCard,
                    {
                      backgroundColor: item.isOrigin ? colors.originCardBg : colors.cardBg,
                      borderColor: item.isOrigin ? colors.goldBorder : colors.borderLight,
                    },
                  ]}
                  highlightBorder={item.isOrigin ? '#F59E0B' : colors.bluePrimary}
                >
                  <View style={styles.expHeader}>
                    <View
                      style={[
                        styles.serverMonogram,
                        {
                          backgroundColor: isExec
                            ? colors.bluePrimary
                            : isStaff
                            ? colors.emeraldBg
                            : item.isOrigin
                            ? colors.goldBg
                            : colors.blueSoftBg,
                          borderColor: item.isOrigin
                            ? colors.goldBorder
                            : isStaff
                            ? colors.emeraldBorder
                            : 'transparent',
                          borderWidth: item.isOrigin || isStaff ? 1 : 0,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.monogramText,
                          {
                            color: isExec
                              ? colors.white
                              : isStaff
                              ? colors.emeraldText
                              : item.isOrigin
                              ? colors.goldText
                              : colors.bluePrimary,
                          },
                        ]}
                      >
                        {item.server.slice(0, 2).toUpperCase()}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tierBadge,
                        { backgroundColor: badge.bg, borderColor: badge.border },
                      ]}
                    >
                      <Ionicons name={badge.icon} size={11} color={badge.text} />
                      <Text style={[styles.tierText, { color: badge.text }]}>{item.tierLabel}</Text>
                    </View>
                  </View>

                  <Text style={[styles.serverName, { color: colors.textPrimary }]}>
                    {item.server}
                  </Text>
                  <Text style={[styles.roleTitle, { color: colors.blueSoftText }]}>
                    {item.role}
                  </Text>

                  {item.note ? (
                    <View style={[styles.originNoteBox, { borderTopColor: colors.goldBorder }]}>
                      <Ionicons name="sparkles-outline" size={13} color={colors.goldText} />
                      <Text style={[styles.originNoteText, { color: colors.goldText }]}>
                        {item.note}
                      </Text>
                    </View>
                  ) : null}
                </HoverCard>
              </RevealOnScroll>
            );
          })}
        </Animated.View>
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
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  filterPill: {
    paddingHorizontal: 15,
    paddingVertical: 9.5,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  filterText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  expCard: {
    borderRadius: 17,
    borderWidth: 1.5,
    padding: 17,
    minHeight: 142,
  },
  expHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 13,
  },
  serverMonogram: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    fontSize: 13,
    fontWeight: '800',
  },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    flexShrink: 1,
  },
  tierText: {
    fontSize: 11,
    fontWeight: '700',
  },
  serverName: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 4,
  },
  roleTitle: {
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '600',
  },
  originNoteBox: {
    marginTop: 10,
    paddingTop: 9,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  originNoteText: {
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
  },
});

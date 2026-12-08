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

function TimelineCard({
  item,
  index,
  isLast,
  pulseAnim,
}: {
  item: ExperienceItem;
  index: number;
  isLast: boolean;
  pulseAnim: Animated.Value;
}) {
  const { colors } = useTheme();
  const isFeaturedMarker = item.category === 'executive' || Boolean(item.isOrigin);

  const badgeIcon: keyof typeof Ionicons.glyphMap = item.isOrigin
    ? 'star'
    : item.category === 'executive'
    ? 'shield'
    : item.category === 'staff_manager'
    ? 'people-circle'
    : item.category === 'general_manager'
    ? 'briefcase'
    : 'people';

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.35],
  });
  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.55, 0],
  });

  return (
    <View style={styles.timelineItem}>
      {/* Vertical Timeline Rail & Unified Blue Marker */}
      <View style={styles.railCol}>
        {!isLast ? (
          <View style={[styles.railLine, { backgroundColor: colors.borderMedium }]} />
        ) : null}
        <View style={styles.markerWrap}>
          {isFeaturedMarker ? (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.markerPulse,
                {
                  backgroundColor: colors.blueSky,
                  opacity: pulseOpacity,
                  transform: [{ scale: pulseScale }],
                },
              ]}
            />
          ) : null}
          <View
            style={[
              styles.markerDot,
              {
                borderColor: colors.bluePrimary,
                backgroundColor: isFeaturedMarker ? colors.bluePrimary : colors.surfaceSoft,
              },
            ]}
          />
        </View>
      </View>

      {/* Unified Card Scheme */}
      <RevealOnScroll
        variant="fade-up"
        delay={Math.min(index * 45, 320)}
        style={styles.timelineCardWrap}
      >
        <HoverCard style={styles.expCard}>
          <View style={styles.expHeader}>
            <Text style={[styles.serverName, { color: colors.textPrimary }]}>{item.server}</Text>
            <View
              style={[
                styles.tierBadge,
                {
                  backgroundColor: colors.blueSoftBg,
                  borderColor: colors.borderMedium,
                },
              ]}
            >
              <Ionicons name={badgeIcon} size={11} color={colors.bluePrimary} />
              <Text style={[styles.tierText, { color: colors.blueSoftText }]}>{item.tierLabel}</Text>
            </View>
          </View>

          <Text style={[styles.roleTitle, { color: colors.textSecondary }]}>{item.role}</Text>

          {item.note ? (
            <View style={[styles.originNoteBox, { borderTopColor: colors.borderLight }]}>
              <Ionicons name="sparkles-outline" size={13} color={colors.blueSky} />
              <Text style={[styles.originNoteText, { color: colors.blueSoftText }]}>
                {item.note}
              </Text>
            </View>
          ) : null}
        </HoverCard>
      </RevealOnScroll>
    </View>
  );
}

export function ExperienceSection() {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const isMobile = width < 560;

  const [selectedFilter, setSelectedFilter] = useState<ExperienceCategory>('all');
  const filterTransition = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 1800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const filteredItems =
    selectedFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === selectedFilter);

  const leadershipItems = filteredItems.filter(
    (item) =>
      item.category === 'executive' ||
      item.category === 'general_manager' ||
      item.category === 'staff_manager'
  );
  const communityItems = filteredItems.filter((item) => item.category === 'community');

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

  const showTwoColumns = selectedFilter === 'all' && isWide;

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
          eyebrow="My Resume"
          title="My Experience"
          subtitle="16 networks managed — from MinePvP to Executive, General, and Staff Management."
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
                  accessibilityRole="button"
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

        {/* Animated Timeline Columns */}
        <Animated.View
          style={{
            opacity: filterTransition,
            transform: [
              {
                translateY: filterTransition.interpolate({
                  inputRange: [0.15, 1],
                  outputRange: [12, 0],
                }),
              },
            ],
          }}
        >
          {showTwoColumns ? (
            <View style={styles.twoColTimeline}>
              <View style={styles.timelineColumn}>
                <View style={styles.columnHeader}>
                  <View style={[styles.columnIconTile, { backgroundColor: colors.blueSoftBg }]}>
                    <Ionicons name="briefcase-outline" size={19} color={colors.bluePrimary} />
                  </View>
                  <Text style={[styles.columnTitle, { color: colors.textPrimary }]}>
                    Executive, General &amp; Staff ({leadershipItems.length})
                  </Text>
                </View>

                {leadershipItems.map((item, idx) => (
                  <TimelineCard
                    key={item.id}
                    item={item}
                    index={idx}
                    isLast={idx === leadershipItems.length - 1}
                    pulseAnim={pulseAnim}
                  />
                ))}
              </View>

              <View style={styles.timelineColumn}>
                <View style={styles.columnHeader}>
                  <View style={[styles.columnIconTile, { backgroundColor: colors.blueSoftBg }]}>
                    <Ionicons name="people-outline" size={19} color={colors.bluePrimary} />
                  </View>
                  <Text style={[styles.columnTitle, { color: colors.textPrimary }]}>
                    Community Management ({communityItems.length})
                  </Text>
                </View>

                {communityItems.map((item, idx) => (
                  <TimelineCard
                    key={item.id}
                    item={item}
                    index={idx}
                    isLast={idx === communityItems.length - 1}
                    pulseAnim={pulseAnim}
                  />
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.singleColTimeline}>
              {filteredItems.map((item, idx) => (
                <TimelineCard
                  key={item.id}
                  item={item}
                  index={idx}
                  isLast={idx === filteredItems.length - 1}
                  pulseAnim={pulseAnim}
                />
              ))}
            </View>
          )}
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
    marginBottom: 28,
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
  twoColTimeline: {
    flexDirection: 'row',
    gap: 32,
    alignItems: 'flex-start',
  },
  timelineColumn: {
    flex: 1,
  },
  singleColTimeline: {
    maxWidth: 740,
  },
  columnHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 20,
  },
  columnIconTile: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  columnTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  railCol: {
    width: 28,
    alignItems: 'center',
    position: 'relative',
  },
  railLine: {
    position: 'absolute',
    top: 24,
    bottom: -10,
    width: 2,
  },
  markerWrap: {
    marginTop: 18,
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerPulse: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  markerDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2.5,
  },
  timelineCardWrap: {
    flex: 1,
    paddingBottom: 14,
  },
  expCard: {
    borderRadius: 14,
    padding: 16,
  },
  expHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 5,
  },
  serverName: {
    fontSize: 16.5,
    fontWeight: '800',
  },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 999,
    borderWidth: 1,
  },
  tierText: {
    fontSize: 11,
    fontWeight: '700',
  },
  roleTitle: {
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '600',
  },
  originNoteBox: {
    marginTop: 9,
    paddingTop: 8,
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

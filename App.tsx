import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NAV_ITEMS, SectionId } from './src/data/portfolioData';
import { SHADOWS } from './src/theme/theme';
import { ScrollProvider, useScrollNotifier } from './src/context/ScrollContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { ToastProvider } from './src/context/ToastContext';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { Preloader } from './src/components/Preloader';
import { Navbar } from './src/components/Navbar';
import { Footer } from './src/components/Footer';
import { HeroSection } from './src/sections/HeroSection';
import { SnapshotSection } from './src/sections/SnapshotSection';
import { AboutSection } from './src/sections/AboutSection';
import { SocialsSection } from './src/sections/SocialsSection';
import { ServicesSection } from './src/sections/ServicesSection';
import { ExperienceSection } from './src/sections/ExperienceSection';
import { PaymentSection } from './src/sections/PaymentSection';
import { ContactSection } from './src/sections/ContactSection';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

function upsertMetaTag(name: string, content: string) {
  if (typeof document === 'undefined') return;
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function PortfolioContent() {
  const { colors, isDark } = useTheme();
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const sectionPositions = useRef<Partial<Record<SectionId, number>>>({});
  const snapshotYRef = useRef<number>(720);
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const backTopAnim = useRef(new Animated.Value(0)).current;
  const { notifyScroll } = useScrollNotifier();

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.title = '_IDK | Minecraft Community Manager Portfolio';
      upsertMetaTag(
        'description',
        '_IDK — 16-year-old Minecraft Community & Executive Manager (GMT +5, EU/NA adjusted). 3 years in Minecraft, 2 years in Community Management, 55+ vouches with 0 de-vouches across 16+ servers.'
      );
      upsertMetaTag('theme-color', isDark ? '#060F22' : '#1D63ED');
    }
  }, [isDark]);

  useEffect(() => {
    Animated.timing(backTopAnim, {
      toValue: showBackTop ? 1 : 0,
      duration: 200,
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  }, [backTopAnim, showBackTop]);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const targetY = sectionPositions.current[sectionId];
    if (typeof targetY === 'number' && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: Math.max(0, targetY - 6),
        animated: true,
      });
      setActiveSection(sectionId);
    }
  }, []);

  const handleScrollToSnapshot = useCallback(() => {
    scrollViewRef.current?.scrollTo({
      y: Math.max(0, snapshotYRef.current - 6),
      animated: true,
    });
  }, []);

  const handleScrollTop = useCallback(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    setActiveSection('about');
  }, []);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
      const maxScroll = Math.max(1, contentSize.height - layoutMeasurement.height);
      const progress = Math.max(0, Math.min(1, contentOffset.y / maxScroll));
      setScrollProgress(progress);

      const shouldShow = contentOffset.y > 340;
      setShowBackTop((prev) => (prev === shouldShow ? prev : shouldShow));

      const probeY = contentOffset.y + 180;
      let current: SectionId = 'about';
      for (const item of NAV_ITEMS) {
        const y = sectionPositions.current[item.id];
        if (typeof y === 'number' && probeY >= y) {
          current = item.id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
      notifyScroll(contentOffset.y);
    },
    [notifyScroll]
  );

  const registerSection = (id: SectionId) => (y: number) => {
    sectionPositions.current[id] = y;
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.canvas }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Preloader />
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
        onScrollTop={handleScrollTop}
      />
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={Platform.OS === 'web'}
      >
        <HeroSection
          onNavigate={handleNavigate}
          onScrollToSnapshot={handleScrollToSnapshot}
        />

        <View
          onLayout={(e) => {
            snapshotYRef.current = e.nativeEvent.layout.y;
          }}
        >
          <SnapshotSection />
        </View>

        <View onLayout={(e) => registerSection('about')(e.nativeEvent.layout.y)}>
          <AboutSection onNavigate={handleNavigate} />
        </View>

        <SocialsSection onNavigate={handleNavigate} />

        <View onLayout={(e) => registerSection('services')(e.nativeEvent.layout.y)}>
          <ServicesSection onNavigate={handleNavigate} />
        </View>

        <View onLayout={(e) => registerSection('experience')(e.nativeEvent.layout.y)}>
          <ExperienceSection />
        </View>

        <View onLayout={(e) => registerSection('payment')(e.nativeEvent.layout.y)}>
          <PaymentSection onNavigate={handleNavigate} />
        </View>

        <View onLayout={(e) => registerSection('contact')(e.nativeEvent.layout.y)}>
          <ContactSection />
        </View>

        <Footer onNavigate={handleNavigate} onScrollTop={handleScrollTop} />
      </ScrollView>

      {/* Floating Back-to-Top Action */}
      <Animated.View
        pointerEvents={showBackTop ? 'auto' : 'none'}
        style={[
          styles.fabWrap,
          {
            opacity: backTopAnim,
            transform: [
              {
                translateY: backTopAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [16, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Pressable
          onPress={handleScrollTop}
          accessibilityRole="button"
          accessibilityLabel="Scroll back to top"
          style={[
            styles.fab,
            SHADOWS.buttonPrimary,
            {
              backgroundColor: colors.buttonPrimary,
              borderColor: colors.white,
            },
            Platform.OS === 'web'
              ? ({ cursor: 'pointer' } as unknown as ViewStyle)
              : undefined,
          ]}
        >
          <Ionicons name="arrow-up" size={20} color={colors.white} />
        </Pressable>
      </Animated.View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <ScrollProvider>
            <PortfolioContent />
          </ScrollProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  fabWrap: {
    position: 'absolute',
    right: 22,
    bottom: 24,
    zIndex: 60,
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

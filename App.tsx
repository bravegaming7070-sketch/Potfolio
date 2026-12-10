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
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { ToastProvider } from './src/context/ToastContext';
import { injectWebPerformanceStyles } from './src/utils/webStyles';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { Preloader } from './src/components/Preloader';
import { Navbar } from './src/components/Navbar';
import { Footer } from './src/components/Footer';
import { HeroSection } from './src/sections/HeroSection';
import { SnapshotSection } from './src/sections/SnapshotSection';
import { AboutSection } from './src/sections/AboutSection';
import { ServicesSection } from './src/sections/ServicesSection';
import { ExperienceSection } from './src/sections/ExperienceSection';
import { PaymentSection } from './src/sections/PaymentSection';
import { ContactSection } from './src/sections/ContactSection';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

// Inject native-scroll + GPU CSS keyframes as early as possible on web
if (Platform.OS === 'web') {
  injectWebPerformanceStyles();
}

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
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const backTopAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      injectWebPerformanceStyles();
      document.title = 'IDKIsKewl | Minecraft Community Manager Portfolio';
      upsertMetaTag(
        'description',
        'IDKIsKewl — 16-year-old Minecraft Community Manager & Executive (GMT +5, EU/NA adjusted). 3 years in Minecraft, 2 years in Community Management, 58+ vouches with 0 de-vouches across 16+ servers.'
      );
      upsertMetaTag('theme-color', isDark ? '#060F22' : '#1D63ED');
    }
  }, [isDark]);

  // Passive rAF-throttled root window scroll tracking on Web (zero layout thrashing)
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;

    let ticking = false;

    const updateFromScroll = () => {
      ticking = false;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const scrolledPastTop = y > 24;
      setIsScrolled((prev) => (prev === scrolledPastTop ? prev : scrolledPastTop));

      const shouldShow = y > 340;
      setShowBackTop((prev) => (prev === shouldShow ? prev : shouldShow));

      let current: SectionId = 'about';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 200) {
            current = item.id;
          }
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    Animated.timing(backTopAnim, {
      toValue: showBackTop ? 1 : 0,
      duration: 180,
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  }, [backTopAnim, showBackTop]);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined') {
      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        setActiveSection(sectionId);
      }
      return;
    }

    const targetY = sectionPositions.current[sectionId];
    if (typeof targetY === 'number' && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: Math.max(0, targetY - 80),
        animated: true,
      });
      setActiveSection(sectionId);
    }
  }, []);

  const handleScrollToSnapshot = useCallback(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined') {
      const el = document.getElementById('snapshot');
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      return;
    }

    scrollViewRef.current?.scrollTo({
      y: Math.max(0, snapshotYRef.current - 80),
      animated: true,
    });
  }, []);

  const handleScrollTop = useCallback(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('about');
      return;
    }

    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    setActiveSection('about');
  }, []);

  const handleNativeScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset } = event.nativeEvent;
      const scrolledPastTop = contentOffset.y > 24;
      setIsScrolled((prev) => (prev === scrolledPastTop ? prev : scrolledPastTop));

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
    },
    []
  );

  const registerSection = (id: SectionId) => (y: number) => {
    sectionPositions.current[id] = y;
  };

  const pageSections = (
    <>
      <HeroSection
        onNavigate={handleNavigate}
        onScrollToSnapshot={handleScrollToSnapshot}
      />

      <View
        nativeID="snapshot"
        onLayout={(e) => {
          snapshotYRef.current = e.nativeEvent.layout.y;
        }}
      >
        <SnapshotSection />
      </View>

      <View
        nativeID="about"
        onLayout={(e) => registerSection('about')(e.nativeEvent.layout.y)}
      >
        <AboutSection onNavigate={handleNavigate} />
      </View>

      <View
        nativeID="services"
        onLayout={(e) => registerSection('services')(e.nativeEvent.layout.y)}
      >
        <ServicesSection onNavigate={handleNavigate} />
      </View>

      <View
        nativeID="experience"
        onLayout={(e) => registerSection('experience')(e.nativeEvent.layout.y)}
      >
        <ExperienceSection />
      </View>

      <View
        nativeID="payment"
        onLayout={(e) => registerSection('payment')(e.nativeEvent.layout.y)}
      >
        <PaymentSection onNavigate={handleNavigate} />
      </View>

      <View
        nativeID="contact"
        onLayout={(e) => registerSection('contact')(e.nativeEvent.layout.y)}
      >
        <ContactSection />
      </View>

      <Footer onNavigate={handleNavigate} onScrollTop={handleScrollTop} />
    </>
  );

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.canvas }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Preloader />

      {Platform.OS === 'web' ? (
        <View style={styles.webFlow}>{pageSections}</View>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          onScroll={handleNativeScroll}
          scrollEventThrottle={32}
        >
          {pageSections}
        </ScrollView>
      )}

      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        onNavigate={handleNavigate}
      />

      {/* Floating Back-to-Top Action */}
      <Animated.View
        pointerEvents={showBackTop ? 'auto' : 'none'}
        style={[
          styles.fabWrap,
          Platform.OS === 'web' ? ({ position: 'fixed' } as unknown as ViewStyle) : undefined,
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
          <PortfolioContent />
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  webFlow: {
    width: '100%',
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

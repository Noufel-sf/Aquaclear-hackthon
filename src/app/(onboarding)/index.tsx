import { router } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Button } from '../../components/ui/Button';
import { PALETTE } from '../../constants/colors';
import { useTranslation } from '../../i18n';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../theme/useTheme';

const { width } = Dimensions.get('window');

interface SlideItem {
  id: string;
  title: string;
  description: string;
  renderIllustration: () => React.ReactNode;
}

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const setOnboardingCompleted = useAppStore((s) => s.setOnboardingCompleted);
  const listRef = useRef<FlatList<SlideItem>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides: SlideItem[] = [
    {
      id: '1',
      title: t.onboarding.slide1Title,
      description: t.onboarding.slide1Desc,
      renderIllustration: () => (
        <Svg width={220} height={180} viewBox="0 0 220 180" fill="none">
          <Circle cx="110" cy="90" r="76" fill={PALETTE.oceanBlueLight} />
          <Path
            d="M42 114C56 102 72 102 86 114C100 126 116 126 130 114C144 102 160 102 178 114"
            stroke={PALETTE.oceanBlue}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <Path
            d="M54 134C68 124 82 124 96 134C110 144 124 144 138 134C152 124 164 124 172 130"
            stroke={PALETTE.aqua}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <Rect x="78" y="64" width="64" height="30" rx="14" fill={PALETTE.deepNavy} />
          <Circle cx="110" cy="79" r="7" fill={PALETTE.aqua} />
          <Path d="M62 79H78M142 79H158" stroke={PALETTE.freshGreen} strokeWidth={4} strokeLinecap="round" />
        </Svg>
      ),
    },
    {
      id: '2',
      title: t.onboarding.slide2Title,
      description: t.onboarding.slide2Desc,
      renderIllustration: () => (
        <Svg width={220} height={180} viewBox="0 0 220 180" fill="none">
          <Circle cx="110" cy="90" r="76" fill={PALETTE.aquaSoft} />
          <Circle cx="110" cy="112" r="34" stroke={PALETTE.oceanBlue} strokeWidth={2.5} strokeDasharray="6 6" />
          <Circle cx="110" cy="112" r="14" fill={PALETTE.warning} fillOpacity={0.35} />
          <Circle cx="110" cy="112" r="6" fill={PALETTE.danger} />
          <Path d="M84 52H136" stroke={PALETTE.deepNavy} strokeWidth={5} strokeLinecap="round" />
          <Circle cx="84" cy="52" r="8" stroke={PALETTE.oceanBlue} strokeWidth={3} />
          <Circle cx="136" cy="52" r="8" stroke={PALETTE.oceanBlue} strokeWidth={3} />
          <Path d="M110 56L92 98M110 56L128 98" stroke={PALETTE.aqua} strokeWidth={2.5} strokeDasharray="4 4" />
        </Svg>
      ),
    },
    {
      id: '3',
      title: t.onboarding.slide3Title,
      description: t.onboarding.slide3Desc,
      renderIllustration: () => (
        <Svg width={220} height={180} viewBox="0 0 220 180" fill="none">
          <Circle cx="110" cy="90" r="76" fill={PALETTE.freshGreenSoft} />
          <Rect x="62" y="54" width="96" height="72" rx="14" fill={PALETTE.white} stroke={PALETTE.oceanBlue} strokeWidth={3} />
          <Path d="M78 78H124" stroke={PALETTE.deepNavy} strokeWidth={4} strokeLinecap="round" />
          <Path d="M78 96H142" stroke={PALETTE.aqua} strokeWidth={4} strokeLinecap="round" />
          <Path d="M78 110H116" stroke={PALETTE.freshGreen} strokeWidth={4} strokeLinecap="round" />
          <Circle cx="144" cy="76" r="8" fill={PALETTE.freshGreen} />
        </Svg>
      ),
    },
  ];

  const completeOnboarding = () => {
    setOnboardingCompleted(true);
    router.replace('/(auth)/login');
  };

  const handleNext = () => {
    if (activeIndex < slides.length - 1) {
      listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    } else {
      completeOnboarding();
    }
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ index?: number | null }> }) => {
      if (viewableItems[0]?.index != null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  ).current;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <View style={styles.topBar}>
        <Text style={[styles.brand, { color: theme.primary }]}>AQUACLEAR</Text>
        <Pressable onPress={completeOnboarding} hitSlop={10}>
          <Text style={[styles.skip, { color: theme.textSecondary }]}>{t.onboarding.skip}</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.illustrationWrap}>{item.renderIllustration()}</View>
            <Text style={[styles.title, { color: theme.textPrimary }]}>{item.title}</Text>
            <Text style={[styles.desc, { color: theme.textSecondary }]}>{item.description}</Text>
          </View>
        )}
      />

      <View style={styles.bottomArea}>
        <View style={styles.dots}>
          {slides.map((s, idx) => {
            const active = idx === activeIndex;
            return (
              <View
                key={s.id}
                style={[
                  styles.dot,
                  {
                    width: active ? 24 : 8,
                    backgroundColor: active ? theme.primary : theme.border,
                  },
                ]}
              />
            );
          })}
        </View>

        <Button
          title={activeIndex === slides.length - 1 ? t.onboarding.getStarted : t.onboarding.next}
          size="lg"
          fullWidth
          onPress={handleNext}
          rightIcon={<ArrowRight size={18} color={PALETTE.white} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 12,
  },
  brand: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  skip: {
    fontSize: 14,
    fontWeight: '600',
  },
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 16,
  },
  illustrationWrap: {
    marginBottom: 12,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },
  desc: {
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    maxWidth: 320,
  },
  bottomArea: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 20,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});

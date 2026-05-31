import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { APP_COLORS } from "@/src/data/themes";
import { setOnboarded } from "@/src/store/useSettings";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    icon: "keypad" as const,
    title: "Meet Votka",
    subtitle:
      "A beautiful, fast keyboard that replaces Gboard on your Android device.",
    bullets: ["Premium themes", "Smooth typing", "Pixel-perfect design"],
  },
  {
    icon: "color-palette" as const,
    title: "Make it yours",
    subtitle:
      "Pick from 8+ stunning themes — neon, pastel, sunset, ocean and more. Tweak key size and feel.",
    bullets: ["8 preset themes", "Adjustable keys", "Haptic feedback"],
  },
  {
    icon: "flash" as const,
    title: "Set Votka as default",
    subtitle:
      "Enable Votka in Android Settings and pick it as your active keyboard. Then type like a pro everywhere.",
    bullets: ["Works in every app", "Replaces Gboard", "One-tap switch"],
  },
];

export default function Onboarding() {
  const [page, setPage] = useState(0);
  const ref = useRef<ScrollView>(null);

  const goNext = async () => {
    if (page < SLIDES.length - 1) {
      const next = page + 1;
      setPage(next);
      ref.current?.scrollTo({ x: next * width, animated: true });
    } else {
      await setOnboarded();
      router.replace("/setup");
    }
  };

  const skip = async () => {
    await setOnboarded();
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={styles.topBar}>
        <Pressable testID="skip-btn" onPress={skip} hitSlop={12}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <ScrollView
        ref={ref}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          setPage(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        style={{ flexGrow: 0 }}
      >
        {SLIDES.map((s, i) => (
          <View key={i} style={[styles.slide, { width }]}>
            <View style={styles.iconWrap}>
              <Ionicons name={s.icon} size={80} color={APP_COLORS.primary} />
            </View>
            <Text style={styles.title}>{s.title}</Text>
            <Text style={styles.subtitle}>{s.subtitle}</Text>
            <View style={styles.bullets}>
              {s.bullets.map((b) => (
                <View key={b} style={styles.bulletRow}>
                  <Ionicons name="checkmark-circle" size={18} color={APP_COLORS.success} />
                  <Text style={styles.bulletText}>{b}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === page && { backgroundColor: APP_COLORS.primary, width: 22 },
            ]}
          />
        ))}
      </View>

      <View style={styles.bottom}>
        <Pressable testID="next-btn" style={styles.cta} onPress={goNext}>
          <Text style={styles.ctaText}>
            {page === SLIDES.length - 1 ? "Set up Votka" : "Continue"}
          </Text>
          <Ionicons name="arrow-forward" size={20} color="#0B1020" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_COLORS.bg },
  topBar: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  skip: { color: APP_COLORS.textMuted, fontSize: 16, fontWeight: "600" },
  slide: {
    flex: 1,
    paddingHorizontal: 32,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: 32,
    backgroundColor: APP_COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: APP_COLORS.textMain,
    letterSpacing: -0.5,
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 17,
    color: APP_COLORS.textMuted,
    marginTop: 12,
    lineHeight: 26,
  },
  bullets: { marginTop: 32, gap: 14 },
  bulletRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  bulletText: { color: APP_COLORS.textMain, fontSize: 15 },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: APP_COLORS.border,
  },
  bottom: {
    padding: 24,
  },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: APP_COLORS.primary,
    height: 56,
    borderRadius: 999,
  },
  ctaText: { color: "#0B1020", fontSize: 17, fontWeight: "700" },
});

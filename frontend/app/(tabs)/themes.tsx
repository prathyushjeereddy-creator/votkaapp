import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { APP_COLORS, PRESET_THEMES, KeyboardTheme } from "@/src/data/themes";
import { useSettings } from "@/src/store/useSettings";
import KeyboardThumb from "@/src/components/KeyboardThumb";

const COLS = 2;
const GAP = 12;
const PAD = 20;
const cardW = (Dimensions.get("window").width - PAD * 2 - GAP * (COLS - 1)) / COLS;

export default function Themes() {
  const { settings, update } = useSettings();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Themes</Text>
      </View>
      <Text style={styles.sub}>Pick your vibe. Changes apply to Votka instantly.</Text>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {PRESET_THEMES.map((t) => (
            <ThemeCard
              key={t.id}
              theme={t}
              active={settings.theme.id === t.id}
              onPress={() => update({ theme: t })}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ThemeCard({
  theme,
  active,
  onPress,
}: {
  theme: KeyboardTheme;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      testID={`theme-${theme.id}`}
      onPress={onPress}
      style={[
        styles.card,
        { width: cardW, borderColor: active ? APP_COLORS.primary : APP_COLORS.border },
      ]}
    >
      <View style={styles.preview}>
        <KeyboardThumb theme={theme} />
      </View>
      <View style={styles.meta}>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{theme.name}</Text>
          <Text style={styles.style}>{theme.isDark ? "Dark" : "Light"}</Text>
        </View>
        {active && (
          <View style={styles.checkmark}>
            <Ionicons name="checkmark" size={16} color="#0B1020" />
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8 },
  title: { color: APP_COLORS.textMain, fontSize: 28, fontWeight: "800" },
  sub: {
    color: APP_COLORS.textMuted,
    fontSize: 14,
    paddingHorizontal: 20,
    marginTop: 4,
  },
  scroll: { padding: PAD, paddingBottom: 40 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: GAP },
  card: {
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 2,
    backgroundColor: APP_COLORS.surface,
  },
  preview: { height: 130 },
  meta: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center",
  },
  name: { color: APP_COLORS.textMain, fontWeight: "700", fontSize: 15 },
  style: { color: APP_COLORS.textMuted, fontSize: 12, marginTop: 2 },
  checkmark: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: APP_COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});

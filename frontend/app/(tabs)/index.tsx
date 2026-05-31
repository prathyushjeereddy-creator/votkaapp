import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { APP_COLORS } from "@/src/data/themes";
import { useSettings } from "@/src/store/useSettings";
import KeyboardThumb from "@/src/components/KeyboardThumb";

export default function Home() {
  const { settings } = useSettings();

  const openSettings = async () => {
    if (Platform.OS !== "android") {
      Alert.alert("Android only", "Votka keyboard is Android-only for now.");
      return;
    }
    try {
      await Linking.sendIntent("android.settings.INPUT_METHOD_SETTINGS");
    } catch {
      Alert.alert("Couldn't open settings");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Welcome to</Text>
            <Text style={styles.brand}>Votka</Text>
          </View>
          <View style={styles.brandMark}>
            <Ionicons name="keypad" size={28} color={APP_COLORS.primary} />
          </View>
        </View>

        {/* Active theme banner */}
        <Pressable
          testID="active-theme-card"
          style={styles.themeBanner}
          onPress={() => router.push("/(tabs)/themes")}
        >
          <View style={styles.themePreview}>
            <KeyboardThumb theme={settings.theme} />
          </View>
          <View style={styles.themeMeta}>
            <Text style={styles.themeCaption}>ACTIVE THEME</Text>
            <Text style={styles.themeName}>{settings.theme.name}</Text>
            <View style={styles.editRow}>
              <Text style={styles.editText}>Change</Text>
              <Ionicons name="chevron-forward" size={16} color={APP_COLORS.primary} />
            </View>
          </View>
        </Pressable>

        {/* Primary CTA: set as default */}
        <Pressable
          testID="set-default-btn"
          style={styles.cta}
          onPress={() => router.push("/setup")}
        >
          <View style={styles.ctaIcon}>
            <Ionicons name="rocket" size={22} color="#0B1020" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.ctaTitle}>Set Votka as default</Text>
            <Text style={styles.ctaSub}>Replace Gboard everywhere on your device</Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color="#0B1020" />
        </Pressable>

        {/* Quick actions */}
        <Text style={styles.sectionTitle}>Quick actions</Text>
        <View style={styles.grid}>
          <ActionTile
            icon="keypad-outline"
            label="Try keyboard"
            onPress={() => router.push("/(tabs)/preview")}
            testID="action-preview"
          />
          <ActionTile
            icon="color-palette-outline"
            label="Themes"
            onPress={() => router.push("/(tabs)/themes")}
            testID="action-themes"
          />
          <ActionTile
            icon="settings-outline"
            label="Settings"
            onPress={() => router.push("/(tabs)/settings")}
            testID="action-settings"
          />
          <ActionTile
            icon="open-outline"
            label="Android settings"
            onPress={openSettings}
            testID="action-android"
          />
        </View>

        {/* Tips */}
        <Text style={styles.sectionTitle}>Why you'll love Votka</Text>
        <View style={styles.tips}>
          <Tip
            icon="flash"
            title="Lightning fast"
            desc="Native Kotlin keyboard, optimised for low latency typing."
          />
          <Tip
            icon="brush"
            title="Beautifully themed"
            desc="8 hand-tuned themes, plus settings for height, radius & haptics."
          />
          <Tip
            icon="phone-portrait"
            title="Works everywhere"
            desc="Once enabled, Votka shows up in every app on your Android device."
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionTile({
  icon,
  label,
  onPress,
  testID,
}: {
  icon: any;
  label: string;
  onPress: () => void;
  testID?: string;
}) {
  return (
    <Pressable testID={testID} style={styles.tile} onPress={onPress}>
      <View style={styles.tileIcon}>
        <Ionicons name={icon} size={22} color={APP_COLORS.primary} />
      </View>
      <Text style={styles.tileLabel}>{label}</Text>
    </Pressable>
  );
}

function Tip({ icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <View style={styles.tipRow}>
      <View style={styles.tipIcon}>
        <Ionicons name={icon} size={20} color={APP_COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.tipTitle}>{title}</Text>
        <Text style={styles.tipDesc}>{desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_COLORS.bg },
  scroll: { padding: 20, paddingBottom: 40 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: { color: APP_COLORS.textMuted, fontSize: 14 },
  brand: {
    color: APP_COLORS.textMain,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  brandMark: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: APP_COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  themeBanner: {
    flexDirection: "row",
    backgroundColor: APP_COLORS.surface,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    marginBottom: 20,
  },
  themePreview: { width: 130, height: 120 },
  themeMeta: { flex: 1, padding: 16, justifyContent: "center" },
  themeCaption: {
    color: APP_COLORS.textMuted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  themeName: { color: APP_COLORS.textMain, fontSize: 22, fontWeight: "700", marginTop: 4 },
  editRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  editText: { color: APP_COLORS.primary, fontWeight: "700", fontSize: 14 },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: APP_COLORS.primary,
    padding: 16,
    borderRadius: 18,
    gap: 14,
  },
  ctaIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(11,16,32,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  ctaTitle: { color: "#0B1020", fontSize: 16, fontWeight: "800" },
  ctaSub: { color: "#0B1020CC", fontSize: 12, marginTop: 2 },
  sectionTitle: {
    color: APP_COLORS.textMain,
    fontSize: 18,
    fontWeight: "700",
    marginTop: 28,
    marginBottom: 12,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  tile: {
    flexGrow: 1,
    flexBasis: "47%",
    backgroundColor: APP_COLORS.surface,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    minHeight: 80,
    justifyContent: "space-between",
  },
  tileIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: APP_COLORS.primary + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  tileLabel: { color: APP_COLORS.textMain, fontWeight: "600", marginTop: 10 },
  tips: { gap: 12 },
  tipRow: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: APP_COLORS.surface,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  tipIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: APP_COLORS.primary + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  tipTitle: { color: APP_COLORS.textMain, fontWeight: "700", fontSize: 15 },
  tipDesc: { color: APP_COLORS.textMuted, fontSize: 13, marginTop: 2, lineHeight: 18 },
});

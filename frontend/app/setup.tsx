import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { APP_COLORS } from "@/src/data/themes";

const STEPS = [
  {
    n: 1,
    title: "Open keyboard settings",
    desc: "Tap the button below to jump to Android's input method settings.",
  },
  {
    n: 2,
    title: "Enable Votka Keyboard",
    desc: "Toggle on Votka in the list of keyboards. Confirm the security prompt.",
  },
  {
    n: 3,
    title: "Pick Votka as default",
    desc: "Open any text field and tap the keyboard icon (or run Choose input method) and select Votka.",
  },
  {
    n: 4,
    title: "Type anywhere",
    desc: "That's it — Votka now replaces Gboard system-wide. Tweak themes any time from this app.",
  },
];

export default function Setup() {
  const openSettings = async () => {
    if (Platform.OS !== "android") {
      Alert.alert(
        "Android only",
        "Votka is currently an Android keyboard. The companion app works everywhere, but the keyboard itself is Android only."
      );
      return;
    }
    try {
      await Linking.sendIntent("android.settings.INPUT_METHOD_SETTINGS");
    } catch {
      Alert.alert(
        "Couldn't open settings",
        "Go to Settings → System → Languages & input → On-screen keyboard, and enable Votka there."
      );
    }
  };

  const showPicker = async () => {
    if (Platform.OS !== "android") return;
    try {
      // Tries the subtype settings shortcut; falls back to plain settings.
      await Linking.sendIntent("android.settings.INPUT_METHOD_SUBTYPE_SETTINGS");
    } catch {
      openSettings();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <Pressable testID="setup-back" onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="chevron-back" size={28} color={APP_COLORS.textMain} />
        </Pressable>
        <Text style={styles.headerTitle}>Set as default</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="keypad" size={48} color={APP_COLORS.primary} />
          </View>
          <Text style={styles.h1}>Make Votka your keyboard</Text>
          <Text style={styles.sub}>
            Follow these 4 steps to replace Gboard with Votka. Takes about 30 seconds.
          </Text>
        </View>

        <View style={styles.steps}>
          {STEPS.map((s) => (
            <View key={s.n} style={styles.step} testID={`step-${s.n}`}>
              <View style={styles.stepNum}>
                <Text style={styles.stepNumText}>{s.n}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.stepTitle}>{s.title}</Text>
                <Text style={styles.stepDesc}>{s.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <Pressable
          testID="open-settings-btn"
          style={styles.primaryBtn}
          onPress={openSettings}
        >
          <Ionicons name="settings-outline" size={20} color="#0B1020" />
          <Text style={styles.primaryBtnText}>Open keyboard settings</Text>
        </Pressable>

        <Pressable
          testID="picker-btn"
          style={styles.secondaryBtn}
          onPress={showPicker}
        >
          <Ionicons name="swap-horizontal" size={20} color={APP_COLORS.primary} />
          <Text style={styles.secondaryBtnText}>Switch input method</Text>
        </Pressable>

        <View style={styles.note}>
          <Ionicons name="information-circle" size={20} color={APP_COLORS.textMuted} />
          <Text style={styles.noteText}>
            Note: The native keyboard only works after you install Votka as a built APK on a
            real Android device. In Expo Go you can preview themes & layouts in the Preview tab.
          </Text>
        </View>

        <Pressable
          testID="done-btn"
          style={styles.doneBtn}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.doneText}>I'm done — take me to the app</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_COLORS.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: { color: APP_COLORS.textMain, fontSize: 17, fontWeight: "700" },
  scroll: { padding: 20, paddingBottom: 60 },
  hero: { alignItems: "flex-start", marginBottom: 24 },
  heroIcon: {
    width: 84,
    height: 84,
    borderRadius: 22,
    backgroundColor: APP_COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  h1: {
    fontSize: 28,
    fontWeight: "800",
    color: APP_COLORS.textMain,
    letterSpacing: -0.4,
    lineHeight: 34,
  },
  sub: { color: APP_COLORS.textMuted, fontSize: 15, marginTop: 8, lineHeight: 22 },
  steps: { gap: 14, marginTop: 12, marginBottom: 28 },
  step: {
    flexDirection: "row",
    backgroundColor: APP_COLORS.surface,
    padding: 16,
    borderRadius: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  stepNum: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: APP_COLORS.primary + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: { color: APP_COLORS.primary, fontWeight: "800" },
  stepTitle: { color: APP_COLORS.textMain, fontSize: 16, fontWeight: "700" },
  stepDesc: { color: APP_COLORS.textMuted, fontSize: 14, marginTop: 4, lineHeight: 20 },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: 54,
    borderRadius: 999,
    backgroundColor: APP_COLORS.primary,
  },
  primaryBtnText: { color: "#0B1020", fontSize: 16, fontWeight: "700" },
  secondaryBtn: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: 54,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    backgroundColor: APP_COLORS.surface,
  },
  secondaryBtnText: { color: APP_COLORS.primary, fontSize: 16, fontWeight: "700" },
  note: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: APP_COLORS.surface,
    padding: 14,
    borderRadius: 12,
    marginTop: 22,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
  },
  noteText: { flex: 1, color: APP_COLORS.textMuted, fontSize: 13, lineHeight: 19 },
  doneBtn: { alignSelf: "center", marginTop: 22, padding: 10 },
  doneText: { color: APP_COLORS.textMuted, fontWeight: "600" },
});

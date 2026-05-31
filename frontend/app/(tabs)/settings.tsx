import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  Pressable,
  Platform,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { APP_COLORS } from "@/src/data/themes";
import { useSettings } from "@/src/store/useSettings";

export default function Settings() {
  const { settings, update } = useSettings();

  const openIME = async () => {
    if (Platform.OS !== "android") {
      Alert.alert("Android only");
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
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Section title="Typing">
          <ToggleRow
            icon="phone-portrait"
            label="Haptic feedback"
            sub="Subtle vibration on each key tap"
            value={settings.haptics}
            onValueChange={(v) => update({ haptics: v })}
            testID="toggle-haptics"
          />
          <ToggleRow
            icon="volume-medium"
            label="Key sounds"
            sub="Play system click on key press"
            value={settings.sounds}
            onValueChange={(v) => update({ sounds: v })}
            testID="toggle-sounds"
          />
          <ToggleRow
            icon="text"
            label="Auto-capitalize"
            sub="First letter of every sentence"
            value={settings.autoCap}
            onValueChange={(v) => update({ autoCap: v })}
            testID="toggle-autocap"
          />
        </Section>

        <Section title="Appearance">
          <Stepper
            icon="resize"
            label="Key height"
            value={settings.keyHeight}
            min={40}
            max={64}
            step={2}
            suffix="dp"
            onChange={(v) => update({ keyHeight: v })}
            testID="stepper-height"
          />
          <Stepper
            icon="apps"
            label="Corner radius"
            value={settings.keyRadius}
            min={2}
            max={20}
            step={1}
            suffix="dp"
            onChange={(v) => update({ keyRadius: v })}
            testID="stepper-radius"
          />
        </Section>

        <Section title="System">
          <LinkRow
            icon="keypad"
            label="Android keyboard settings"
            sub="Enable & manage Votka"
            onPress={openIME}
            testID="link-android"
          />
        </Section>

        <Section title="About">
          <View style={styles.aboutBox}>
            <View style={styles.aboutHeader}>
              <View style={styles.aboutIcon}>
                <Ionicons name="keypad" size={28} color={APP_COLORS.primary} />
              </View>
              <View>
                <Text style={styles.aboutTitle}>Votka</Text>
                <Text style={styles.aboutVersion}>Version 1.0.0</Text>
              </View>
            </View>
            <Text style={styles.aboutDesc}>
              A modern, customisable Android keyboard. Native InputMethodService — ships
              inside your APK and replaces Gboard system-wide once enabled.
            </Text>
          </View>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: 28 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

function ToggleRow({
  icon,
  label,
  sub,
  value,
  onValueChange,
  testID,
}: {
  icon: any;
  label: string;
  sub: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
  testID?: string;
}) {
  return (
    <View style={styles.row} testID={testID}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={18} color={APP_COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: "#374151", true: APP_COLORS.primary }}
        thumbColor="#fff"
      />
    </View>
  );
}

function Stepper({
  icon,
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
  testID,
}: {
  icon: any;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (v: number) => void;
  testID?: string;
}) {
  return (
    <View style={styles.row} testID={testID}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={18} color={APP_COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowSub}>
          {value}
          {suffix ?? ""}
        </Text>
      </View>
      <View style={styles.stepBtns}>
        <Pressable
          testID={`${testID}-minus`}
          onPress={() => onChange(Math.max(min, value - step))}
          style={styles.stepBtn}
        >
          <Ionicons name="remove" size={20} color={APP_COLORS.textMain} />
        </Pressable>
        <Pressable
          testID={`${testID}-plus`}
          onPress={() => onChange(Math.min(max, value + step))}
          style={styles.stepBtn}
        >
          <Ionicons name="add" size={20} color={APP_COLORS.textMain} />
        </Pressable>
      </View>
    </View>
  );
}

function LinkRow({
  icon,
  label,
  sub,
  onPress,
  testID,
}: {
  icon: any;
  label: string;
  sub: string;
  onPress: () => void;
  testID?: string;
}) {
  return (
    <Pressable style={styles.row} onPress={onPress} testID={testID}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={18} color={APP_COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowSub}>{sub}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={APP_COLORS.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  title: { color: APP_COLORS.textMain, fontSize: 28, fontWeight: "800" },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionTitle: {
    color: APP_COLORS.textMuted,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionCard: {
    backgroundColor: APP_COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: APP_COLORS.border,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: APP_COLORS.primary + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { color: APP_COLORS.textMain, fontSize: 15, fontWeight: "600" },
  rowSub: { color: APP_COLORS.textMuted, fontSize: 12, marginTop: 2 },
  stepBtns: { flexDirection: "row", gap: 8 },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: APP_COLORS.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
  },
  aboutBox: { padding: 16 },
  aboutHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  aboutIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: APP_COLORS.primary + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  aboutTitle: { color: APP_COLORS.textMain, fontSize: 20, fontWeight: "800" },
  aboutVersion: { color: APP_COLORS.textMuted, fontSize: 13, marginTop: 2 },
  aboutDesc: { color: APP_COLORS.textMuted, fontSize: 13, lineHeight: 20 },
});

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { APP_COLORS } from "@/src/data/themes";
import { useSettings } from "@/src/store/useSettings";
import Keyboard from "@/src/components/Keyboard";

export default function Preview() {
  const { settings } = useSettings();
  const [text, setText] = useState("");

  const insert = (s: string) => setText((t) => t + s);
  const backspace = () => setText((t) => t.slice(0, -1));
  const enter = () => setText((t) => t + "\n");
  const clear = () => setText("");

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Preview</Text>
        <Pressable testID="clear-btn" onPress={clear} hitSlop={10}>
          <Ionicons name="trash-outline" size={22} color={APP_COLORS.textMuted} />
        </Pressable>
      </View>
      <Text style={styles.sub}>
        Tap the keys — this is an exact mirror of the native Votka keyboard.
      </Text>

      <View style={styles.fieldWrap}>
        <View style={styles.fieldHeader}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color={APP_COLORS.textMuted} />
          <Text style={styles.fieldLabel}>Type here to test</Text>
        </View>
        <TextInput
          testID="preview-input"
          value={text}
          onChangeText={setText}
          multiline
          showSoftInputOnFocus={false}
          placeholder="Try typing with Votka..."
          placeholderTextColor={APP_COLORS.textMuted}
          style={styles.input}
        />
      </View>

      <View style={{ flex: 1 }} />

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <Keyboard
          theme={settings.theme}
          haptics={settings.haptics}
          keyHeight={settings.keyHeight}
          keyRadius={settings.keyRadius}
          onInsert={insert}
          onBackspace={backspace}
          onEnter={enter}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_COLORS.bg },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  title: { color: APP_COLORS.textMain, fontSize: 28, fontWeight: "800" },
  sub: {
    color: APP_COLORS.textMuted,
    fontSize: 14,
    paddingHorizontal: 20,
    marginTop: 4,
  },
  fieldWrap: {
    margin: 20,
    backgroundColor: APP_COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    padding: 14,
  },
  fieldHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  fieldLabel: {
    color: APP_COLORS.textMuted,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  input: {
    color: APP_COLORS.textMain,
    fontSize: 18,
    minHeight: 100,
    textAlignVertical: "top",
  },
});

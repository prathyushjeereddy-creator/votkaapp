// In-app Votka keyboard preview - mirrors the native Kotlin IME behavior 1:1
// so users can preview themes & layouts inside the app (works in Expo Go).

import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, Dimensions } from "react-native";
import * as Haptics from "expo-haptics";
import { KeyboardTheme } from "@/src/data/themes";

const LETTER_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const NUMBER_ROWS = ["1234567890", "-/:;()$&@\"", ".,?!'"];
const SYMBOL_ROWS = ["[]{}#%^*+=", "_\\|~<>€£¥•", ".,?!'"];

type Mode = "letters" | "numbers" | "symbols";

type Props = {
  theme: KeyboardTheme;
  haptics: boolean;
  keyHeight: number;
  keyRadius: number;
  onInsert: (s: string) => void;
  onBackspace: () => void;
  onEnter: () => void;
};

export default function Keyboard({
  theme,
  haptics,
  keyHeight,
  keyRadius,
  onInsert,
  onBackspace,
  onEnter,
}: Props) {
  const [shifted, setShifted] = useState(true);
  const [capsLock, setCapsLock] = useState(false);
  const [mode, setMode] = useState<Mode>("letters");

  const rows =
    mode === "numbers" ? NUMBER_ROWS : mode === "symbols" ? SYMBOL_ROWS : LETTER_ROWS;

  const handlePress = (action: () => void) => {
    if (haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    action();
  };

  const typeChar = (c: string) => {
    const ch = mode === "letters" && (shifted || capsLock) ? c.toUpperCase() : c;
    onInsert(ch);
    if (mode === "letters" && shifted && !capsLock) setShifted(false);
  };

  const onShift = () => {
    if (mode !== "letters") {
      setMode(mode === "numbers" ? "symbols" : "numbers");
      return;
    }
    if (capsLock) {
      setCapsLock(false);
      setShifted(false);
    } else if (shifted) {
      setShifted(false);
    } else {
      setShifted(true);
    }
  };

  const onShiftLong = () => {
    if (mode === "letters") {
      setCapsLock(true);
      setShifted(true);
    }
  };

  return (
    <View
      style={[styles.kb, { backgroundColor: theme.background }]}
      testID="votka-keyboard"
    >
      {/* Row 1 */}
      <Row>
        {rows[0].split("").map((c, i) => (
          <Key
            key={`r0-${i}`}
            label={mode === "letters" && (shifted || capsLock) ? c.toUpperCase() : c}
            theme={theme}
            height={keyHeight}
            radius={keyRadius}
            onPress={() => handlePress(() => typeChar(c))}
          />
        ))}
      </Row>
      {/* Row 2 */}
      <Row>
        {rows[1].split("").map((c, i) => (
          <Key
            key={`r1-${i}`}
            label={mode === "letters" && (shifted || capsLock) ? c.toUpperCase() : c}
            theme={theme}
            height={keyHeight}
            radius={keyRadius}
            onPress={() => handlePress(() => typeChar(c))}
          />
        ))}
      </Row>
      {/* Row 3 */}
      <Row>
        <Key
          label={
            mode === "numbers"
              ? "=\\<"
              : mode === "symbols"
              ? "?123"
              : capsLock
              ? "⇪"
              : "⇧"
          }
          theme={theme}
          height={keyHeight}
          radius={keyRadius}
          flex={1.5}
          special
          highlighted={mode === "letters" && (shifted || capsLock)}
          onPress={() => handlePress(onShift)}
          onLongPress={() => handlePress(onShiftLong)}
          testID="key-shift"
        />
        {rows[2].split("").map((c, i) => (
          <Key
            key={`r2-${i}`}
            label={mode === "letters" && (shifted || capsLock) ? c.toUpperCase() : c}
            theme={theme}
            height={keyHeight}
            radius={keyRadius}
            onPress={() => handlePress(() => typeChar(c))}
          />
        ))}
        <Key
          label="⌫"
          theme={theme}
          height={keyHeight}
          radius={keyRadius}
          flex={1.5}
          special
          onPress={() => handlePress(onBackspace)}
          testID="key-backspace"
        />
      </Row>
      {/* Row 4 */}
      <Row>
        <Key
          label={mode === "letters" ? "?123" : "ABC"}
          theme={theme}
          height={keyHeight}
          radius={keyRadius}
          flex={1.5}
          special
          onPress={() =>
            handlePress(() => {
              setMode(mode === "letters" ? "numbers" : "letters");
              setShifted(false);
              setCapsLock(false);
            })
          }
          testID="key-mode"
        />
        <Key
          label=","
          theme={theme}
          height={keyHeight}
          radius={keyRadius}
          special
          onPress={() => handlePress(() => onInsert(","))}
        />
        <Key
          label="space"
          theme={theme}
          height={keyHeight}
          radius={keyRadius}
          flex={4}
          onPress={() => handlePress(() => onInsert(" "))}
          testID="key-space"
        />
        <Key
          label="."
          theme={theme}
          height={keyHeight}
          radius={keyRadius}
          special
          onPress={() => handlePress(() => onInsert("."))}
        />
        <Key
          label="⏎"
          theme={theme}
          height={keyHeight}
          radius={keyRadius}
          flex={1.5}
          accent
          onPress={() => handlePress(onEnter)}
          testID="key-enter"
        />
      </Row>
    </View>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

type KeyProps = {
  label: string;
  theme: KeyboardTheme;
  height: number;
  radius: number;
  flex?: number;
  special?: boolean;
  accent?: boolean;
  highlighted?: boolean;
  onPress: () => void;
  onLongPress?: () => void;
  testID?: string;
};

function Key({
  label,
  theme,
  height,
  radius,
  flex = 1,
  special,
  accent,
  highlighted,
  onPress,
  onLongPress,
  testID,
}: KeyProps) {
  const bg = accent
    ? theme.accent
    : highlighted
    ? theme.accent
    : special
    ? theme.key_bg_special
    : theme.key_bg;
  const color = highlighted ? "#FFFFFF" : special ? theme.key_text_special : theme.key_text;
  const isLong = label.length > 1 && label !== "space";
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.key,
        {
          flex,
          height,
          backgroundColor: bg,
          borderRadius: radius,
          opacity: pressed ? 0.72 : 1,
          transform: [{ scale: pressed ? 0.96 : 1 }],
        },
      ]}
    >
      <Text
        style={[
          styles.keyLabel,
          {
            color,
            fontSize: isLong ? 14 : 20,
            fontWeight: isLong ? "600" : "500",
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kb: {
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  row: {
    flexDirection: "row",
  },
  key: {
    marginHorizontal: 3,
    marginVertical: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  keyLabel: {
    includeFontPadding: false,
  },
});

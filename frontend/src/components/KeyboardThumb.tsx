// Mini keyboard preview - non-interactive thumbnail for theme cards.

import React from "react";
import { View, StyleSheet } from "react-native";
import { KeyboardTheme } from "@/src/data/themes";

export default function KeyboardThumb({ theme }: { theme: KeyboardTheme }) {
  const rows = [10, 9, 9, 5];
  return (
    <View style={[styles.kb, { backgroundColor: theme.background }]} testID="theme-thumb">
      {rows.map((count, r) => (
        <View key={r} style={styles.row}>
          {Array.from({ length: count }).map((_, i) => {
            const isAccent = r === 3 && i === 4;
            const isSpecial = r === 3 && (i === 0 || i === 2);
            const bg = isAccent
              ? theme.accent
              : isSpecial
              ? theme.key_bg_special
              : theme.key_bg;
            const flex = r === 3 && i === 3 ? 3 : 1;
            return (
              <View
                key={i}
                style={[
                  styles.key,
                  {
                    flex,
                    backgroundColor: bg,
                  },
                ]}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  kb: {
    flex: 1,
    padding: 4,
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    marginVertical: 2,
  },
  key: {
    height: 14,
    marginHorizontal: 1.5,
    borderRadius: 2,
  },
});

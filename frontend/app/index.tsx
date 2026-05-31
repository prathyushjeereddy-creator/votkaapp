import { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { router } from "expo-router";
import { getOnboarded } from "@/src/store/useSettings";
import { APP_COLORS } from "@/src/data/themes";

export default function Index() {
  useEffect(() => {
    (async () => {
      const done = await getOnboarded();
      router.replace(done ? "/(tabs)" : "/onboarding");
    })();
  }, []);

  return (
    <View style={styles.container} testID="boot-screen">
      <ActivityIndicator color={APP_COLORS.primary} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
  },
});

// Writes the live config to <documentDirectory>/votka_config.json which
// the native Android InputMethodService reads on each onStartInputView.
// documentDirectory in Expo maps to the app's internal filesDir on Android,
// which is the exact same path the IME service has access to.

import * as FileSystem from "expo-file-system";
import { KeyboardTheme } from "@/src/data/themes";

export type VotkaConfig = {
  theme: KeyboardTheme;
  haptics: boolean;
  sounds: boolean;
  auto_cap: boolean;
  key_height: number;
  key_radius: number;
};

const FILE = "votka_config.json";

export async function writeConfig(cfg: VotkaConfig) {
  try {
    const dir = (FileSystem as any).Paths?.document?.uri ?? FileSystem.documentDirectory;
    if (!dir) return;
    const uri = `${dir}${FILE}`;
    // New FileSystem API (SDK 54) prefers File API but legacy writeAsStringAsync still works
    if ((FileSystem as any).writeAsStringAsync) {
      await (FileSystem as any).writeAsStringAsync(uri, JSON.stringify(cfg));
    } else if ((FileSystem as any).File) {
      const file = new (FileSystem as any).File(uri);
      if (file.exists) file.delete();
      file.create();
      file.write(JSON.stringify(cfg));
    }
  } catch (e) {
    console.warn("[votka] writeConfig failed", e);
  }
}

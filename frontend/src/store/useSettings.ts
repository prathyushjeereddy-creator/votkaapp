// Settings + theme state for Votka. Persists to AsyncStorage via shared
// `storage` helper AND mirrors to a JSON file the native IME reads.

import { useCallback, useEffect, useState } from "react";
import { storage } from "@/src/utils/storage";
import { PRESET_THEMES, KeyboardTheme } from "@/src/data/themes";
import { writeConfig } from "@/src/utils/votkaConfig";

const KEYS = {
  themeId: "votka.theme.id",
  haptics: "votka.haptics",
  sounds: "votka.sounds",
  autoCap: "votka.auto_cap",
  keyHeight: "votka.key_height",
  keyRadius: "votka.key_radius",
  onboarded: "votka.onboarded",
};

export type Settings = {
  theme: KeyboardTheme;
  haptics: boolean;
  sounds: boolean;
  autoCap: boolean;
  keyHeight: number;
  keyRadius: number;
};

const DEFAULTS: Settings = {
  theme: PRESET_THEMES[1], // dark_default
  haptics: true,
  sounds: false,
  autoCap: true,
  keyHeight: 48,
  keyRadius: 6,
};

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const themeId = (await storage.getItem(KEYS.themeId, DEFAULTS.theme.id)) as string;
      const haptics = (await storage.getItem(KEYS.haptics, DEFAULTS.haptics)) as boolean;
      const sounds = (await storage.getItem(KEYS.sounds, DEFAULTS.sounds)) as boolean;
      const autoCap = (await storage.getItem(KEYS.autoCap, DEFAULTS.autoCap)) as boolean;
      const keyHeight = (await storage.getItem(KEYS.keyHeight, DEFAULTS.keyHeight)) as number;
      const keyRadius = (await storage.getItem(KEYS.keyRadius, DEFAULTS.keyRadius)) as number;

      const theme = PRESET_THEMES.find((t) => t.id === themeId) ?? DEFAULTS.theme;
      const next = { theme, haptics, sounds, autoCap, keyHeight, keyRadius };
      setSettings(next);
      setLoaded(true);
      mirror(next);
    })();
  }, []);

  const mirror = (s: Settings) => {
    writeConfig({
      theme: s.theme,
      haptics: s.haptics,
      sounds: s.sounds,
      auto_cap: s.autoCap,
      key_height: s.keyHeight,
      key_radius: s.keyRadius,
    });
  };

  const update = useCallback(
    async (partial: Partial<Settings>) => {
      const next = { ...settings, ...partial };
      setSettings(next);
      if (partial.theme) await storage.setItem(KEYS.themeId, partial.theme.id);
      if (partial.haptics !== undefined) await storage.setItem(KEYS.haptics, partial.haptics);
      if (partial.sounds !== undefined) await storage.setItem(KEYS.sounds, partial.sounds);
      if (partial.autoCap !== undefined) await storage.setItem(KEYS.autoCap, partial.autoCap);
      if (partial.keyHeight !== undefined) await storage.setItem(KEYS.keyHeight, partial.keyHeight);
      if (partial.keyRadius !== undefined) await storage.setItem(KEYS.keyRadius, partial.keyRadius);
      mirror(next);
    },
    [settings]
  );

  return { settings, loaded, update };
}

export async function getOnboarded(): Promise<boolean> {
  const v = await storage.getItem(KEYS.onboarded, false);
  return !!v;
}
export async function setOnboarded() {
  await storage.setItem(KEYS.onboarded, true);
}

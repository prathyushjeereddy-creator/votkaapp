export type KeyboardTheme = {
  id: string;
  name: string;
  background: string;
  key_bg: string;
  key_bg_special: string;
  key_text: string;
  key_text_special: string;
  accent: string;
  isDark: boolean;
};

export const PRESET_THEMES: KeyboardTheme[] = [
  {
    id: "light_default",
    name: "Light",
    background: "#D1D5DB",
    key_bg: "#FFFFFF",
    key_bg_special: "#9CA3AF",
    key_text: "#1F2937",
    key_text_special: "#111827",
    accent: "#3B82F6",
    isDark: false,
  },
  {
    id: "dark_default",
    name: "Dark",
    background: "#1F2937",
    key_bg: "#374151",
    key_bg_special: "#4B5563",
    key_text: "#F9FAFB",
    key_text_special: "#E5E7EB",
    accent: "#A78BFA",
    isDark: true,
  },
  {
    id: "pastel_dream",
    name: "Pastel Dream",
    background: "#FDF4FF",
    key_bg: "#FAE8FF",
    key_bg_special: "#F5D0FE",
    key_text: "#701A75",
    key_text_special: "#86198F",
    accent: "#D946EF",
    isDark: false,
  },
  {
    id: "neon_cyber",
    name: "Neon Cyber",
    background: "#09090B",
    key_bg: "#18181B",
    key_bg_special: "#27272A",
    key_text: "#A3E635",
    key_text_special: "#84CC16",
    accent: "#A3E635",
    isDark: true,
  },
  {
    id: "monochrome",
    name: "Monochrome",
    background: "#000000",
    key_bg: "#171717",
    key_bg_special: "#262626",
    key_text: "#FFFFFF",
    key_text_special: "#A3A3A3",
    accent: "#FFFFFF",
    isDark: true,
  },
  {
    id: "sunset",
    name: "Sunset",
    background: "#7C2D12",
    key_bg: "#9A3412",
    key_bg_special: "#C2410C",
    key_text: "#FFF7ED",
    key_text_special: "#FFEDD5",
    accent: "#FB923C",
    isDark: true,
  },
  {
    id: "ocean",
    name: "Ocean",
    background: "#0C4A6E",
    key_bg: "#075985",
    key_bg_special: "#0369A1",
    key_text: "#E0F2FE",
    key_text_special: "#BAE6FD",
    accent: "#38BDF8",
    isDark: true,
  },
  {
    id: "mint",
    name: "Mint",
    background: "#ECFDF5",
    key_bg: "#FFFFFF",
    key_bg_special: "#A7F3D0",
    key_text: "#064E3B",
    key_text_special: "#065F46",
    accent: "#10B981",
    isDark: false,
  },
];

export const APP_COLORS = {
  bg: "#0B1020",
  surface: "#141B30",
  surfaceElevated: "#1B2340",
  primary: "#A78BFA",
  primaryActive: "#8B5CF6",
  textMain: "#F8FAFC",
  textMuted: "#94A3B8",
  border: "#1F2A44",
  success: "#34D399",
  danger: "#F87171",
};

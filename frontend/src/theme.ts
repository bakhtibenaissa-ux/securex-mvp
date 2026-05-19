// SECUREX Design System - Theme tokens
export const COLORS = {
  // Brand
  navy: "#0F172A",
  navyDeep: "#172554",
  blue: "#1E3A8A",
  blueLight: "#3B82F6",
  blueSoft: "#DBEAFE",
  green: "#10B981",
  greenSoft: "#D1FAE5",
  amber: "#F59E0B",
  amberSoft: "#FEF3C7",
  red: "#EF4444",
  redSoft: "#FEE2E2",
  purple: "#8B5CF6",
  // Surfaces
  bg: "#F8FAFC",
  card: "#FFFFFF",
  sidebar: "#0F172A",
  sidebarActive: "#1E293B",
  // Text
  text: "#0F172A",
  textMuted: "#64748B",
  textSubtle: "#94A3B8",
  textLight: "#F8FAFC",
  // Border
  border: "#E2E8F0",
  borderStrong: "#CBD5E1",
} as const;

export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

export const RADIUS = { sm: 6, md: 8, lg: 12, xl: 16, pill: 9999 } as const;

export const TYPO = {
  h1: { fontSize: 30, lineHeight: 38, fontWeight: "800" as const, letterSpacing: -0.5 },
  h2: { fontSize: 24, lineHeight: 32, fontWeight: "700" as const, letterSpacing: -0.3 },
  h3: { fontSize: 18, lineHeight: 26, fontWeight: "700" as const },
  h4: { fontSize: 16, lineHeight: 22, fontWeight: "600" as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: "400" as const },
  small: { fontSize: 13, lineHeight: 18, fontWeight: "400" as const },
  micro: { fontSize: 11, lineHeight: 14, fontWeight: "600" as const, letterSpacing: 0.4 },
} as const;

export const SHADOW = {
  sm: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  md: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  lg: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 8,
  },
};

export const STATUS_BADGES: Record<
  string,
  { bg: string; color: string; label: string }
> = {
  // Mission statuses
  published: { bg: COLORS.blueSoft, color: COLORS.blue, label: "Publiée" },
  in_progress: { bg: COLORS.greenSoft, color: COLORS.green, label: "En cours" },
  completed: { bg: "#F1F5F9", color: COLORS.textMuted, label: "Terminée" },
  draft: { bg: "#F1F5F9", color: COLORS.textMuted, label: "Brouillon" },
  cancelled: { bg: COLORS.redSoft, color: COLORS.red, label: "Annulée" },
  // Validation
  validated: { bg: COLORS.greenSoft, color: COLORS.green, label: "Validé" },
  pending: { bg: COLORS.amberSoft, color: "#B45309", label: "En attente" },
  rejected: { bg: COLORS.redSoft, color: COLORS.red, label: "Refusé" },
  // Signalement
  signalé: { bg: COLORS.amberSoft, color: "#B45309", label: "Signalé" },
  bloqué: { bg: COLORS.redSoft, color: COLORS.red, label: "Bloqué" },
  avertissement: { bg: COLORS.amberSoft, color: "#B45309", label: "Avertissement" },
  résolu: { bg: COLORS.greenSoft, color: COLORS.green, label: "Résolu" },
  blocked: { bg: COLORS.redSoft, color: COLORS.red, label: "Bloqué" },
  warned: { bg: COLORS.amberSoft, color: "#B45309", label: "Avertissement" },
  // Severity
  critique: { bg: COLORS.redSoft, color: COLORS.red, label: "Critique" },
  majeur: { bg: COLORS.amberSoft, color: "#B45309", label: "Majeur" },
  mineur: { bg: "#F1F5F9", color: COLORS.textMuted, label: "Mineur" },
  en_cours: { bg: COLORS.greenSoft, color: COLORS.green, label: "En cours" },
  // Service
  opérationnel: { bg: COLORS.greenSoft, color: COLORS.green, label: "Opérationnel" },
  dégradation: { bg: COLORS.amberSoft, color: "#B45309", label: "Dégradation" },
  panne: { bg: COLORS.redSoft, color: COLORS.red, label: "Panne" },
  // Urgent
  urgent: { bg: COLORS.redSoft, color: COLORS.red, label: "URGENT" },
};

export const BREAKPOINTS = { mobile: 768, tablet: 1024 };

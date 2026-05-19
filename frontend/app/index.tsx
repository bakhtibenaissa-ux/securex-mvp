// SECUREX — Global landing / role selector
import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS, RADIUS, SHADOW, SPACING } from "../src/theme";
import { Logo } from "../src/components/Logo";
import { useResponsive } from "../src/useResponsive";

const ROLES = [
  {
    id: "entreprise",
    title: "Entreprise",
    subtitle: "SÉCUREX PRO",
    desc: "Publier des missions, trouver des agents qualifiés, piloter vos opérations.",
    icon: "briefcase" as const,
    color: COLORS.blue,
    href: "/entreprise/accueil",
    cta: "Accéder à SECUREX PRO",
  },
  {
    id: "agent",
    title: "Agent",
    subtitle: "SÉCUREX AGENT",
    desc: "Accédez à des missions qualifiées et développez votre activité.",
    icon: "user" as const,
    color: COLORS.green,
    href: "/agent/dashboard",
    cta: "Accéder à mon espace agent",
  },
  {
    id: "admin",
    title: "Admin",
    subtitle: "TOUR DE CONTRÔLE",
    desc: "Supervision plateforme, validations, signalements, incidents.",
    icon: "shield" as const,
    color: COLORS.navy,
    href: "/admin/dashboard",
    cta: "Accéder au backoffice",
  },
];

export default function Landing() {
  const { isMobile } = useResponsive();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroWrap}>
          <View style={styles.heroInner}>
            <View style={styles.brandRow}>
              <Logo size={48} variant="light" showText />
            </View>
            <Text style={styles.heroTitle}>
              Bienvenue sur <Text style={{ color: COLORS.blueLight }}>SECUREX</Text>
            </Text>
            <Text style={styles.heroTagline}>« Le bon profil. Au bon moment. »</Text>
            <Text style={styles.heroDesc}>
              La plateforme SaaS dédiée aux entreprises de sécurité privée pour trouver,
              gérer et collaborer efficacement avec des agents qualifiés.
            </Text>
            <View style={styles.heroStats}>
              <Stat value="1 248" label="Entreprises actives" />
              <Stat value="5 732" label="Agents qualifiés" />
              <Stat value="892" label="Missions en cours" />
            </View>
          </View>
        </View>

        <View style={[styles.rolesWrap, isMobile && styles.rolesWrapMobile]} testID="role-selector">
          <Text style={styles.rolesTitle}>Choisissez votre espace</Text>
          <View style={[styles.rolesGrid, isMobile && styles.rolesGridMobile]}>
            {ROLES.map((r) => (
              <RoleCard key={r.id} {...r} mobile={isMobile} />
            ))}
          </View>
        </View>

        <View style={[styles.featuresWrap, isMobile && styles.featuresMobile]}>
          <Feature icon="shield" title="Fiabilité & Sécurité" desc="Agents qualifiés et vérifiés CNAPS pour des missions en toute confiance." />
          <Feature icon="zap" title="Réactivité" desc="Trouvez le bon profil rapidement, au bon moment, pour chaque mission." />
          <Feature icon="clock" title="Disponibilité 24/7" desc="Plateforme accessible à tout moment pour gérer vos besoins terrain." />
          <Feature icon="lock" title="Confidentialité" desc="Vos données et missions sont protégées et sécurisées en permanence." />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 SECUREX – Tous droits réservés.</Text>
          <Text style={styles.footerTagline}>Le bon profil. Au bon moment.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function RoleCard({
  id, title, subtitle, desc, icon, color, href, cta, mobile,
}: any) {
  return (
    <TouchableOpacity
      style={[styles.roleCard, mobile && { width: "100%" }]}
      onPress={() => router.push(href)}
      activeOpacity={0.9}
      testID={`role-card-${id}`}
    >
      <View style={[styles.roleIconBox, { backgroundColor: color + "15" }]}>
        <Feather name={icon} size={28} color={color} />
      </View>
      <Text style={[styles.roleSubtitle, { color }]}>{subtitle}</Text>
      <Text style={styles.roleTitle}>{title}</Text>
      <Text style={styles.roleDesc}>{desc}</Text>
      <View style={[styles.roleCta, { backgroundColor: color }]}>
        <Text style={styles.roleCtaText}>{cta}</Text>
        <Feather name="arrow-right" size={16} color="#FFFFFF" />
      </View>
    </TouchableOpacity>
  );
}

function Feature({ icon, title, desc }: { icon: keyof typeof Feather.glyphMap; title: string; desc: string }) {
  return (
    <View style={styles.feature}>
      <View style={styles.featureIcon}>
        <Feather name={icon} size={20} color={COLORS.blueLight} />
      </View>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.navy },
  scroll: { paddingBottom: SPACING.xl },
  heroWrap: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxl + 32,
    alignItems: "center",
  },
  heroInner: { maxWidth: 1100, width: "100%", alignItems: "flex-start" },
  brandRow: { marginBottom: SPACING.xl },
  heroTitle: {
    fontSize: 42,
    lineHeight: 50,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: -1.2,
    marginBottom: SPACING.sm,
  },
  heroTagline: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.blueLight,
    fontStyle: "italic",
    marginBottom: SPACING.md,
    letterSpacing: 0.3,
  },
  heroDesc: {
    fontSize: 15,
    lineHeight: 24,
    color: "#CBD5E1",
    maxWidth: 600,
    marginBottom: SPACING.xl,
  },
  heroStats: {
    flexDirection: "row",
    gap: SPACING.xl,
    flexWrap: "wrap",
  },
  stat: {},
  statValue: { fontSize: 26, fontWeight: "800", color: "#FFFFFF", letterSpacing: -0.5 },
  statLabel: { fontSize: 12, color: "#94A3B8", marginTop: 2, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.6 },

  rolesWrap: {
    backgroundColor: COLORS.bg,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
    marginTop: -32,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    alignItems: "center",
  },
  rolesWrapMobile: { paddingVertical: SPACING.xl },
  rolesTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.5,
    marginBottom: SPACING.xl,
  },
  rolesGrid: {
    flexDirection: "row",
    gap: SPACING.lg,
    flexWrap: "wrap",
    justifyContent: "center",
    maxWidth: 1100,
  },
  rolesGridMobile: { flexDirection: "column", width: "100%" },
  roleCard: {
    width: 320,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW.md,
  },
  roleIconBox: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  roleSubtitle: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  roleDesc: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textMuted,
    marginBottom: SPACING.lg,
    minHeight: 63,
  },
  roleCta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    paddingVertical: 14,
    borderRadius: RADIUS.md,
  },
  roleCtaText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14, letterSpacing: 0.3 },

  featuresWrap: {
    backgroundColor: COLORS.navy,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.lg,
    justifyContent: "center",
  },
  featuresMobile: { flexDirection: "column" },
  feature: { width: 260, minWidth: 220 },
  featureIcon: {
    width: 40, height: 40, borderRadius: RADIUS.md,
    backgroundColor: "rgba(59,130,246,0.15)",
    alignItems: "center", justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  featureTitle: { color: "#FFFFFF", fontSize: 16, fontWeight: "700", marginBottom: 4 },
  featureDesc: { color: "#94A3B8", fontSize: 13, lineHeight: 19 },

  footer: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    alignItems: "center",
    backgroundColor: COLORS.navy,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.06)",
  },
  footerText: { color: "#64748B", fontSize: 12 },
  footerTagline: { color: COLORS.blueLight, fontSize: 11, fontWeight: "600", marginTop: 4, letterSpacing: 1 },
});

// SECUREX PRO — Accueil
import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS, RADIUS, SHADOW, SPACING } from "../../src/theme";
import { Logo } from "../../src/components/Logo";
import { useResponsive } from "../../src/useResponsive";

export default function AccueilEntreprise() {
  const { isMobile } = useResponsive();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.push("/")} testID="back-home">
            <Feather name="arrow-left" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <Logo size={32} variant="light" showText />
          <TouchableOpacity
            onPress={() => router.push("/entreprise/inscription")}
            style={styles.connectBtn}
            testID="se-connecter-btn"
          >
            <Text style={styles.connectText}>Se connecter</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroEyebrow}>SÉCUREX PRO</Text>
          <Text style={styles.heroTitle}>
            Bienvenue sur{"\n"}<Text style={{ color: COLORS.blueLight }}>SECUREX PRO</Text>
          </Text>
          <Text style={styles.heroDesc}>
            La plateforme dédiée aux entreprises de sécurité privée pour trouver, gérer
            et collaborer efficacement avec des agents qualifiés.
          </Text>
        </View>

        <View style={[styles.ctaGrid, isMobile && styles.ctaGridMobile]} testID="cta-grid">
          <CTACard
            icon="user-check"
            iconBg={COLORS.blueSoft}
            iconColor={COLORS.blue}
            title="JE RECHERCHE UN AGENT"
            desc="En quelques clics, j'accède à tous les agents disponibles pour répondre à mes besoins."
            cta="RECHERCHER UN AGENT"
            color={COLORS.blue}
            onPress={() => router.push("/entreprise/recherche")}
            testID="cta-rechercher-agent"
          />
          <CTACard
            icon="radio"
            iconBg={COLORS.greenSoft}
            iconColor={COLORS.green}
            title="JE SOUHAITE PUBLIER UNE MISSION"
            desc="Publier une mission sur Securex pour attirer des profils d'agents qualifiés au bon moment."
            cta="PUBLIER UNE MISSION"
            color={COLORS.green}
            onPress={() => router.push("/entreprise/publier-mission")}
            testID="cta-publier-mission"
          />
          <CTACard
            icon="bar-chart-2"
            iconBg={COLORS.blueSoft}
            iconColor={COLORS.blue}
            title="J'ACCÈDE À MON TABLEAU DE BORD"
            desc="Votre espace Pro, l'outil numérique qui permet aux entreprises de suivre et analyser leurs missions."
            cta="ACCÉDER AU TABLEAU DE BORD"
            color={COLORS.blue}
            onPress={() => router.push("/entreprise/dashboard")}
            testID="cta-tableau-de-bord"
          />
        </View>

        <View style={[styles.features, isMobile && styles.featuresMobile]}>
          <Feature icon="shield" title="Fiabilité & Sécurité" desc="Agents qualifiés et vérifiés pour des missions en toute confiance." />
          <Feature icon="zap" title="Réactivité" desc="Trouvez le bon profil rapidement, au bon moment, pour chaque mission." />
          <Feature icon="clock" title="Disponibilité 24/7" desc="Plateforme accessible à tout moment pour gérer vos besoins." />
          <Feature icon="lock" title="Confidentialité" desc="Vos données et missions sont protégées et sécurisées en permanence." />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function CTACard({ icon, iconBg, iconColor, title, desc, cta, color, onPress, testID }: any) {
  return (
    <View style={styles.ctaCard}>
      <View style={[styles.ctaIcon, { backgroundColor: iconBg }]}>
        <Feather name={icon} size={28} color={iconColor} />
      </View>
      <Text style={styles.ctaTitle}>{title}</Text>
      <View style={[styles.divider, { backgroundColor: color }]} />
      <Text style={styles.ctaDesc}>{desc}</Text>
      <TouchableOpacity
        style={[styles.ctaBtn, { backgroundColor: color }]}
        onPress={onPress}
        testID={testID}
      >
        <Text style={styles.ctaBtnText}>{cta}</Text>
        <Feather name="chevron-right" size={16} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

function Feature({ icon, title, desc }: any) {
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
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  connectBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: RADIUS.md,
  },
  connectText: { color: "#FFFFFF", fontWeight: "600", fontSize: 13 },
  hero: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xxl,
    maxWidth: 700,
  },
  heroEyebrow: { color: COLORS.blueLight, fontSize: 12, fontWeight: "800", letterSpacing: 2, marginBottom: 8 },
  heroTitle: { fontSize: 44, lineHeight: 52, fontWeight: "900", color: "#FFFFFF", letterSpacing: -1.5, marginBottom: SPACING.md },
  heroDesc: { fontSize: 16, lineHeight: 24, color: "#CBD5E1" },
  ctaGrid: {
    flexDirection: "row",
    gap: SPACING.lg,
    flexWrap: "wrap",
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    justifyContent: "center",
  },
  ctaGridMobile: { flexDirection: "column" },
  ctaCard: {
    width: 320,
    flexGrow: 1,
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    alignItems: "center",
    ...SHADOW.md,
  },
  ctaIcon: { width: 64, height: 64, borderRadius: 32, alignItems: "center", justifyContent: "center", marginBottom: SPACING.md },
  ctaTitle: { fontSize: 14, fontWeight: "800", color: COLORS.text, textAlign: "center", letterSpacing: 1, marginBottom: SPACING.sm },
  divider: { width: 40, height: 3, borderRadius: 2, marginBottom: SPACING.md },
  ctaDesc: { fontSize: 13, lineHeight: 20, color: COLORS.textMuted, textAlign: "center", marginBottom: SPACING.lg, minHeight: 80 },
  ctaBtn: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    paddingVertical: 14,
    borderRadius: RADIUS.md,
  },
  ctaBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13, letterSpacing: 0.5 },
  features: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    justifyContent: "center",
  },
  featuresMobile: { flexDirection: "column" },
  feature: { width: 240, minWidth: 200 },
  featureIcon: { width: 40, height: 40, borderRadius: 8, backgroundColor: "rgba(59,130,246,0.15)", alignItems: "center", justifyContent: "center", marginBottom: SPACING.sm },
  featureTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "700", marginBottom: 4 },
  featureDesc: { color: "#94A3B8", fontSize: 12, lineHeight: 18 },
});

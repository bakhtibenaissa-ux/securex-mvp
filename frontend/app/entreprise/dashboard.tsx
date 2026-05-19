// Entreprise Dashboard
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { KPICard } from "../../src/components/KPICard";
import { Badge } from "../../src/components/Badge";
import { Avatar } from "../../src/components/Avatar";
import { Button } from "../../src/components/Button";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_ENTREPRISE, USER_ENTREPRISE } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { api } from "../../src/api";

export default function DashboardEntreprise() {
  const { isMobile } = useResponsive();
  const [missions, setMissions] = useState<any[]>([]);
  const [agents, setAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [m, a] = await Promise.all([api.missions({ limit: 8 }), api.agents()]);
        setMissions(m);
        setAgents(a.slice(0, 4));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const urgent = missions.filter((m) => m.urgent);
  const inProgress = missions.filter((m) => m.status === "in_progress");

  return (
    <AppShell
      items={NAV_ENTREPRISE}
      brand="PRO"
      user={USER_ENTREPRISE}
      title="Bonjour Marc 👋"
      subtitle="Voici un résumé de votre activité Protecta Sécurité"
      rightHeader={
        <View style={{ flexDirection: "row", gap: SPACING.sm }}>
          <Button
            label="Publier une mission"
            icon="plus"
            variant="primary"
            onPress={() => router.push("/entreprise/publier-mission")}
            testID="quick-publier"
          />
          <Button
            label="Rechercher profil"
            icon="search"
            variant="secondary"
            onPress={() => router.push("/entreprise/recherche")}
            testID="quick-recherche"
          />
        </View>
      }
    >
      {loading ? (
        <ActivityIndicator color={COLORS.blue} />
      ) : (
        <>
          {/* KPIs */}
          <View style={[styles.kpiGrid, isMobile && styles.kpiGridMobile]} testID="kpi-grid">
            <KPICard label="Missions en cours" value={inProgress.length || 12} icon="briefcase" iconBg={COLORS.blueSoft} iconColor={COLORS.blue} delta="+3 cette semaine" />
            <KPICard label="Missions urgentes" value={urgent.length || 4} icon="alert-triangle" iconBg={COLORS.redSoft} iconColor={COLORS.red} delta="2 à pourvoir" deltaColor={COLORS.red} highlighted />
            <KPICard label="Agents disponibles" value={agents.length * 8 || 47} icon="users" iconBg={COLORS.greenSoft} iconColor={COLORS.green} delta="+12 aujourd'hui" />
            <KPICard label="Taux de matching" value="94%" icon="trending-up" iconBg="#EDE9FE" iconColor={COLORS.purple} delta="+5% ce mois" />
          </View>

          {/* Quick CTAs row */}
          <View style={[styles.bigCtaRow, isMobile && { flexDirection: "column" }]}>
            <TouchableOpacity
              style={[styles.bigCta, { backgroundColor: COLORS.blue }]}
              onPress={() => router.push("/entreprise/publier-mission")}
              testID="big-cta-publier"
            >
              <View style={styles.bigCtaIcon}>
                <Feather name="edit-3" size={26} color="#FFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.bigCtaTitle}>Publier une mission</Text>
                <Text style={styles.bigCtaDesc}>Diffuser à des agents qualifiés en 5 étapes</Text>
              </View>
              <Feather name="arrow-right" size={20} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.bigCta, { backgroundColor: COLORS.green }]}
              onPress={() => router.push("/entreprise/recherche")}
              testID="big-cta-rechercher"
            >
              <View style={styles.bigCtaIcon}>
                <Feather name="user-check" size={26} color="#FFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.bigCtaTitle}>Rechercher un profil</Text>
                <Text style={styles.bigCtaDesc}>Trouver l'agent idéal dans notre base</Text>
              </View>
              <Feather name="arrow-right" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>

          {/* Missions en cours */}
          <Card style={{ marginTop: SPACING.lg }}>
            <View style={styles.sectionHead}>
              <View>
                <Text style={styles.sectionTitle}>Missions en cours</Text>
                <Text style={styles.sectionSub}>Suivi opérationnel temps réel</Text>
              </View>
              <Button label="Voir tout" variant="ghost" size="sm" iconRight="chevron-right" onPress={() => {}} />
            </View>
            {missions.slice(0, 5).map((m) => (
              <TouchableOpacity
                key={m.id}
                style={styles.missionRow}
                onPress={() => router.push(`/entreprise/matching?missionId=${m.id}` as any)}
                testID={`mission-row-${m.code}`}
              >
                <View style={[styles.missionDot, { backgroundColor: m.urgent ? COLORS.red : COLORS.green }]} />
                <View style={{ flex: 1 }}>
                  <View style={styles.missionRowTop}>
                    <Text style={styles.missionTitle} numberOfLines={1}>{m.title}</Text>
                    {m.urgent && <Badge status="urgent" />}
                  </View>
                  <Text style={styles.missionMeta}>{m.company_name} • {m.city} • {m.start_date}</Text>
                </View>
                <Text style={styles.missionRate}>{m.hourly_rate}€/h</Text>
                <Feather name="chevron-right" size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            ))}
          </Card>

          {/* Bottom row: favoris + activity */}
          <View style={[styles.bottomRow, isMobile && { flexDirection: "column" }]}>
            <Card style={[styles.colCard, { flex: 1.4 }]}>
              <View style={styles.sectionHead}>
                <Text style={styles.sectionTitle}>Profils favoris</Text>
                <Button label="Tous" variant="ghost" size="sm" onPress={() => {}} />
              </View>
              {agents.map((a) => (
                <View key={a.id} style={styles.favRow}>
                  <Avatar name={`${a.first_name} ${a.last_name}`} color={a.avatar_color} size={36} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.favName}>{a.first_name} {a.last_name}</Text>
                    <Text style={styles.favRole}>{a.job_primary} • {a.city}</Text>
                  </View>
                  <View style={styles.favRating}>
                    <Feather name="star" size={12} color="#F59E0B" />
                    <Text style={styles.favRatingText}>{a.rating}</Text>
                  </View>
                </View>
              ))}
            </Card>

            <Card style={[styles.colCard, { flex: 1 }]}>
              <View style={styles.sectionHead}>
                <Text style={styles.sectionTitle}>Activité récente</Text>
              </View>
              {[
                { i: "check-circle", c: COLORS.green, t: "Mission pourvue", d: "Carrefour Talence • il y a 12 min" },
                { i: "user-plus", c: COLORS.blue, t: "Nouveau profil compatible", d: "Karim B. • il y a 25 min" },
                { i: "send", c: COLORS.blue, t: "Mission diffusée à 42 agents", d: "Système U Nantes • il y a 1h" },
                { i: "alert-triangle", c: COLORS.red, t: "Mission urgente publiée", d: "Stade de France • il y a 2h" },
              ].map((a, i) => (
                <View key={i} style={styles.actRow}>
                  <View style={[styles.actIcon, { backgroundColor: a.c + "20" }]}>
                    <Feather name={a.i as any} size={14} color={a.c} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.actTitle}>{a.t}</Text>
                    <Text style={styles.actDesc}>{a.d}</Text>
                  </View>
                </View>
              ))}
            </Card>
          </View>

          {/* Info entreprise */}
          <Card style={{ marginTop: SPACING.lg }}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Mon entreprise</Text>
              <Badge status="validated" icon="check-circle" />
            </View>
            <View style={[styles.infoGrid, isMobile && { flexDirection: "column" }]}>
              <InfoLine label="Raison sociale" value="Protecta Sécurité" />
              <InfoLine label="SIRET" value="828 125 456 00012" />
              <InfoLine label="Contact" value="Marc Durand" />
              <InfoLine label="Abonnement" value="SECUREX Pro+" />
            </View>
          </Card>
        </>
      )}
    </AppShell>
  );
}

function InfoLine({ label, value }: any) {
  return (
    <View style={styles.info}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kpiGrid: { flexDirection: "row", gap: SPACING.md, flexWrap: "wrap" },
  kpiGridMobile: { flexDirection: "column" },
  bigCtaRow: { flexDirection: "row", gap: SPACING.md, marginTop: SPACING.lg },
  bigCta: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    padding: SPACING.lg,
    borderRadius: RADIUS.lg,
  },
  bigCtaIcon: { width: 48, height: 48, borderRadius: RADIUS.md, backgroundColor: "rgba(255,255,255,0.18)", alignItems: "center", justifyContent: "center" },
  bigCtaTitle: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  bigCtaDesc: { color: "rgba(255,255,255,0.85)", fontSize: 12, marginTop: 2 },
  sectionHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: SPACING.md },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  sectionSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  missionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  missionDot: { width: 8, height: 8, borderRadius: 4 },
  missionRowTop: { flexDirection: "row", gap: SPACING.sm, alignItems: "center", marginBottom: 2 },
  missionTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text, flexShrink: 1 },
  missionMeta: { fontSize: 12, color: COLORS.textMuted },
  missionRate: { fontSize: 13, fontWeight: "700", color: COLORS.blue, marginRight: SPACING.sm },
  bottomRow: { flexDirection: "row", gap: SPACING.md, marginTop: SPACING.lg },
  colCard: {},
  favRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: 10, borderTopWidth: 1, borderTopColor: COLORS.border },
  favName: { fontSize: 13, fontWeight: "700", color: COLORS.text },
  favRole: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  favRating: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: COLORS.amberSoft, paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADIUS.pill },
  favRatingText: { fontSize: 11, fontWeight: "700", color: "#B45309" },
  actRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: 10, borderTopWidth: 1, borderTopColor: COLORS.border },
  actIcon: { width: 28, height: 28, borderRadius: RADIUS.md, alignItems: "center", justifyContent: "center" },
  actTitle: { fontSize: 13, fontWeight: "600", color: COLORS.text },
  actDesc: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  infoGrid: { flexDirection: "row", gap: SPACING.lg, flexWrap: "wrap" },
  info: { minWidth: 180 },
  infoLabel: { fontSize: 11, color: COLORS.textMuted, marginBottom: 4, fontWeight: "600", letterSpacing: 0.3 },
  infoValue: { fontSize: 14, fontWeight: "600", color: COLORS.text },
});

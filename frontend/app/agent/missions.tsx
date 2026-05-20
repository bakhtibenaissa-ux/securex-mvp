// Consultation des missions (agent)
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { Badge } from "../../src/components/Badge";
import { Button } from "../../src/components/Button";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_AGENT, USER_AGENT } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { api } from "../../src/api";

const TABS = [
  { id: "urgentes", label: "Urgentes", icon: "alert-triangle" as const },
  { id: "compatibles", label: "Compatibles", icon: "target" as const },
  { id: "disponibles", label: "Disponibles", icon: "calendar" as const },
  { id: "recentes", label: "Récentes", icon: "clock" as const },
];

export default function MissionsConsultation() {
  const { isMobile } = useResponsive();
  const [missions, setMissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("urgentes");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await api.missions({ limit: 30 });
        setMissions(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = missions.filter((m) => {
    if (tab === "urgentes") return m.urgent;
    if (tab === "compatibles") return ["Agent de sécurité", "Rondier"].includes(m.job);
    if (tab === "disponibles") return m.status === "published";
    if (tab === "recentes") return true;
    return true;
  });

  return (
    <AppShell
      items={NAV_AGENT}
      brand="AGENT"
      user={USER_AGENT}
      title="Consultation des missions"
      subtitle="Trouvez votre prochaine mission qualifiée"
    >
      {/* Tabs */}
      <View style={styles.tabsRow} testID="mission-tabs">
        {TABS.map((t) => {
          const active = tab === t.id;
          const count = t.id === "urgentes" ? missions.filter((m) => m.urgent).length : missions.length;
          return (
            <TouchableOpacity
              key={t.id}
              onPress={() => setTab(t.id)}
              style={[styles.tabBtn, active && styles.tabBtnActive]}
              testID={`tab-${t.id}`}
            >
              <Feather name={t.icon} size={14} color={active ? COLORS.blue : COLORS.textMuted} />
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
              <View style={[styles.tabBadge, active && { backgroundColor: COLORS.blueSoft }]}>
                <Text style={[styles.tabBadgeText, active && { color: COLORS.blue }]}>{count}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Cards grid */}
      {loading ? <ActivityIndicator color={COLORS.blue} /> : (
        <View style={[styles.grid, isMobile && { flexDirection: "column" }]}>
          {filtered.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={[styles.missionCard, isMobile && { width: "100%" }]}
              onPress={() => router.push(`/agent/mission/${m.id}` as any)}
              testID={`mission-card-${m.code}`}
              activeOpacity={0.85}
            >
              <View style={styles.cardHead}>
                <View style={[styles.companyLogo, { backgroundColor: m.company_logo_color }]}>
                  <Text style={styles.companyInitial}>{m.company_name[0]}</Text>
                </View>
                {m.urgent && <Badge status="urgent" />}
              </View>
              <Text style={styles.cardTitle} numberOfLines={2}>{m.title}</Text>
              <Text style={styles.cardCompany}>{m.company_name}</Text>
              <View style={styles.metaList}>
                <Meta icon="map-pin" text={`${m.city} (${m.region.split("-")[0]})`} />
                <Meta icon="calendar" text={m.start_date} />
                <Meta icon="clock" text={`${m.start_time} - ${m.end_time}`} />
                <Meta icon="dollar-sign" text={`${m.hourly_rate}€ brut/h`} bold />
              </View>
              <Button
                label="Voir la mission"
                variant="secondary"
                size="sm"
                fullWidth
                onPress={() => router.push(`/agent/mission/${m.id}` as any)}
              />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </AppShell>
  );
}

function Meta({ icon, text, bold }: any) {
  return (
    <View style={styles.metaItem}>
      <Feather name={icon} size={13} color={COLORS.textMuted} />
      <Text style={[styles.metaText, bold && { fontWeight: "700", color: COLORS.text }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tabsRow: { flexDirection: "row", gap: SPACING.sm, marginBottom: SPACING.lg, flexWrap: "wrap" },
  tabBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 8, paddingHorizontal: 14, backgroundColor: "#FFF", borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border },
  tabBtnActive: { borderColor: COLORS.blue, backgroundColor: "#FFFFFF" },
  tabText: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted },
  tabTextActive: { color: COLORS.blue },
  tabBadge: { paddingHorizontal: 6, paddingVertical: 1, backgroundColor: "#F1F5F9", borderRadius: 10, marginLeft: 4 },
  tabBadgeText: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.md },
  missionCard: { width: 320, flexGrow: 1, maxWidth: 380, backgroundColor: "#FFF", borderRadius: RADIUS.lg, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border, gap: SPACING.sm },
  cardHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  companyLogo: { width: 44, height: 44, borderRadius: RADIUS.md, alignItems: "center", justifyContent: "center" },
  companyInitial: { color: "#FFF", fontWeight: "800", fontSize: 18 },
  cardTitle: { fontSize: 15, fontWeight: "800", color: COLORS.text, minHeight: 40 },
  cardCompany: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600", marginTop: -4 },
  metaList: { gap: 8, marginTop: SPACING.sm, marginBottom: SPACING.sm },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  metaText: { fontSize: 13, color: COLORS.textMuted },
});

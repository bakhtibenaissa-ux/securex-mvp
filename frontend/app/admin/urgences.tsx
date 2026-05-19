// Admin - Urgences & Système
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { Badge } from "../../src/components/Badge";
import { Button } from "../../src/components/Button";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_ADMIN, USER_ADMIN } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { useToast } from "../../src/components/Toast";
import { api } from "../../src/api";

const SEVERITY_ICON: Record<string, { icon: string; color: string }> = {
  critique: { icon: "alert-circle", color: COLORS.red },
  majeur: { icon: "alert-triangle", color: "#B45309" },
  mineur: { icon: "info", color: COLORS.textMuted },
};

export default function AdminUrgences() {
  const { isMobile } = useResponsive();
  const toast = useToast();
  const [data, setData] = useState<any>(null);
  const [tab, setTab] = useState<"actifs" | "tous" | "maintenance">("actifs");

  useEffect(() => {
    (async () => setData(await api.adminIncidents()))();
  }, []);

  if (!data) {
    return <AppShell items={NAV_ADMIN} brand="ADMIN" user={USER_ADMIN} title="Urgences & Système"><ActivityIndicator color={COLORS.blue} /></AppShell>;
  }

  const items = tab === "actifs" ? data.items.filter((i: any) => i.statut === "en_cours") :
    tab === "tous" ? data.items :
    [];

  return (
    <AppShell
      items={NAV_ADMIN}
      brand="ADMIN"
      user={USER_ADMIN}
      title="Urgences & Système"
      subtitle="Surveillance et gestion des incidents de la plateforme"
      rightHeader={<Button label="Créer un incident" icon="plus" variant="primary" size="sm" onPress={() => toast.show("Création d'incident", "Formulaire ouvert", "info")} testID="create-incident" />}
    >
      {/* Stats */}
      <View style={[styles.statsRow, isMobile && { flexDirection: "column" }]}>
        <StatCard icon="alert-circle" color={COLORS.red} bg={COLORS.redSoft} label="Incidents critiques" value={data.counts.critiques || 3} sub="Nécessitent une action" subColor={COLORS.red} />
        <StatCard icon="alert-triangle" color="#B45309" bg={COLORS.amberSoft} label="Incidents majeurs" value={data.counts.majeurs || 5} sub="En cours" />
        <StatCard icon="info" color={COLORS.textMuted} bg="#F1F5F9" label="Incidents mineurs" value={data.counts.mineurs || 12} sub="En cours" />
        <StatCard icon="tool" color={COLORS.blue} bg={COLORS.blueSoft} label="Maintenance planifiée" value={data.counts.maintenance || 2} sub="À venir" />
      </View>

      <Card>
        {/* Tabs */}
        <View style={styles.tabs}>
          {[
            { id: "actifs", label: "Incidents actifs", count: data.items.filter((i: any) => i.statut === "en_cours").length },
            { id: "tous", label: "Tous les incidents", count: data.items.length },
            { id: "maintenance", label: "Maintenance", count: data.counts.maintenance || 2 },
          ].map((t) => {
            const active = tab === t.id;
            return (
              <TouchableOpacity key={t.id} onPress={() => setTab(t.id as any)} style={[styles.tab, active && styles.tabActive]} testID={`tab-${t.id}`}>
                <Text style={[styles.tabText, active && { color: COLORS.blue }]}>{t.label}</Text>
                <View style={[styles.tabBadge, active && { backgroundColor: COLORS.blue }]}>
                  <Text style={[styles.tabBadgeText, active && { color: "#FFF" }]}>{t.count}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Table */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            <View style={[styles.tableHead, isMobile && { display: "none" }]}>
              <Text style={[styles.th, { flex: 2 }]}>Incident</Text>
              <Text style={[styles.th, { flex: 1 }]}>Type</Text>
              <Text style={[styles.th, { flex: 1 }]}>Statut</Text>
              <Text style={[styles.th, { flex: 1 }]}>Sévérité</Text>
              <Text style={[styles.th, { flex: 1.2 }]}>Signalé le</Text>
              <Text style={[styles.th, { flex: 1 }]}>Dernière MAJ</Text>
              <Text style={[styles.th, { width: 100 }]}>Actions</Text>
            </View>
            {items.map((it: any) => {
              const sev = SEVERITY_ICON[it.severite];
              return (
                <View key={it.id} style={[styles.row, isMobile && { flexDirection: "column", alignItems: "flex-start" }]} testID={`incident-${it.id}`}>
                  <View style={[styles.cell, { flex: 2, flexDirection: "row", gap: 8, alignItems: "center" }]}>
                    <View style={[styles.sevIcon, { backgroundColor: sev.color + "20" }]}>
                      <Feather name={sev.icon as any} size={14} color={sev.color} />
                    </View>
                    <Text style={styles.title}>{it.title}</Text>
                  </View>
                  <View style={[styles.cell, { flex: 1 }]}><Text style={styles.text}>{it.type}</Text></View>
                  <View style={[styles.cell, { flex: 1 }]}><Badge status={it.statut} /></View>
                  <View style={[styles.cell, { flex: 1 }]}><Badge status={it.severite} /></View>
                  <View style={[styles.cell, { flex: 1.2 }]}><Text style={styles.text}>{it.signalé_le}</Text></View>
                  <View style={[styles.cell, { flex: 1 }]}><Text style={styles.text}>{it.derniere_mise_a_jour}</Text></View>
                  <View style={[styles.cell, { width: 100 }]}>
                    <Button label="Voir détail" variant="secondary" size="sm" onPress={() => {}} testID={`detail-${it.id}`} />
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </Card>

      {/* Statut des services */}
      <Card style={{ marginTop: SPACING.lg }}>
        <Text style={styles.sectionTitle}>Statut des services</Text>
        <View style={[styles.servicesGrid, isMobile && { flexDirection: "column" }]}>
          {data.services.map((s: any, i: number) => (
            <View key={i} style={styles.serviceCard}>
              <Text style={styles.serviceName}>{s.nom}</Text>
              <View style={{ marginTop: 6 }}>
                <Badge status={s.statut} icon={s.statut === "opérationnel" ? "check-circle" : s.statut === "dégradation" ? "alert-triangle" : "x-circle"} />
              </View>
            </View>
          ))}
        </View>
      </Card>
    </AppShell>
  );
}

function StatCard({ icon, color, bg, label, value, sub, subColor }: any) {
  return (
    <Card style={{ flex: 1 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={[styles.statIcon, { backgroundColor: bg }]}><Feather name={icon} size={16} color={color} /></View>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      {sub ? <Text style={[styles.statSub, subColor && { color: subColor }]}>{sub}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: "row", gap: SPACING.md, marginBottom: SPACING.lg },
  statIcon: { width: 32, height: 32, borderRadius: RADIUS.md, alignItems: "center", justifyContent: "center" },
  statLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },
  statValue: { fontSize: 32, fontWeight: "800", letterSpacing: -0.8, marginTop: SPACING.sm, color: COLORS.text },
  statSub: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600", marginTop: 2 },

  tabs: { flexDirection: "row", gap: SPACING.lg, borderBottomWidth: 1, borderBottomColor: COLORS.border, marginBottom: SPACING.md, flexWrap: "wrap" },
  tab: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 10, paddingHorizontal: 4, borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabActive: { borderBottomColor: COLORS.blue },
  tabText: { fontSize: 13, fontWeight: "700", color: COLORS.textMuted },
  tabBadge: { paddingHorizontal: 7, paddingVertical: 1, backgroundColor: "#F1F5F9", borderRadius: 10 },
  tabBadgeText: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted },

  tableHead: { flexDirection: "row", paddingVertical: 10, paddingHorizontal: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: SPACING.sm },
  th: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5 },
  row: { flexDirection: "row", paddingVertical: 12, paddingHorizontal: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: SPACING.sm, alignItems: "center" },
  cell: { justifyContent: "center" },
  sevIcon: { width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 13, fontWeight: "700", color: COLORS.text },
  text: { fontSize: 12, color: COLORS.textMuted },

  sectionTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text, marginBottom: SPACING.md, textTransform: "uppercase", letterSpacing: 0.5 },
  servicesGrid: { flexDirection: "row", gap: SPACING.md, flexWrap: "wrap" },
  serviceCard: { flex: 1, minWidth: 140, padding: SPACING.md, backgroundColor: COLORS.bg, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border },
  serviceName: { fontSize: 12, fontWeight: "700", color: COLORS.text },
});

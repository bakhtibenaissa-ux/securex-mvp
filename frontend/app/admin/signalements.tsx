// Admin - Signalements & statuts
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { Badge } from "../../src/components/Badge";
import { Avatar } from "../../src/components/Avatar";
import { Button } from "../../src/components/Button";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_ADMIN, USER_ADMIN } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { api } from "../../src/api";

export default function AdminSignalements() {
  const { isMobile } = useResponsive();
  const [data, setData] = useState<any>(null);
  const [filter, setFilter] = useState("Tous");

  useEffect(() => {
    (async () => setData(await api.adminSignalements()))();
  }, []);

  if (!data) {
    return <AppShell items={NAV_ADMIN} brand="ADMIN" user={USER_ADMIN} title="Signalements"><ActivityIndicator color={COLORS.blue} /></AppShell>;
  }

  const filtered = filter === "Tous" ? data.items :
    filter === "Signalés" ? data.items.filter((i: any) => i.statut === "signalé") :
    filter === "Bloqués" ? data.items.filter((i: any) => i.statut === "bloqué") :
    filter === "Avertis" ? data.items.filter((i: any) => i.statut === "avertissement") :
    [];

  return (
    <AppShell
      items={NAV_ADMIN}
      brand="ADMIN"
      user={USER_ADMIN}
      title="Signalements, blocages & avertissements"
      subtitle="Gérez les signalements et les statuts des profils"
      rightHeader={<Button label="Exporter" icon="download" variant="secondary" size="sm" onPress={() => {}} />}
    >
      {/* Stats row */}
      <View style={[styles.statsRow, isMobile && { flexDirection: "column" }]}>
        <StatCard icon="flag" iconColor={COLORS.red} bg={COLORS.redSoft} label="Signalements" value={data.counts.signalements || 8} delta="+2 aujourd'hui" deltaColor={COLORS.green} />
        <StatCard icon="lock" iconColor={COLORS.red} bg={COLORS.redSoft} label="Bloqués" value={data.counts.bloques || 3} delta="+1 aujourd'hui" deltaColor={COLORS.green} />
        <StatCard icon="alert-triangle" iconColor="#B45309" bg={COLORS.amberSoft} label="Avertissements" value={data.counts.avertissements || 5} delta="+1 aujourd'hui" deltaColor={COLORS.green} />
        <StatCard icon="check-circle" iconColor={COLORS.green} bg={COLORS.greenSoft} label="Résolus" value={data.counts.resolus || 28} delta="+6 cette semaine" deltaColor={COLORS.green} />
      </View>

      <Card>
        {/* Tabs */}
        <View style={styles.tabs}>
          {["Tous", "Signalés", "Bloqués", "Avertis", "Résolus"].map((t) => {
            const active = filter === t;
            const count = t === "Tous" ? data.items.length :
              t === "Signalés" ? data.counts.signalements :
              t === "Bloqués" ? data.counts.bloques :
              t === "Avertis" ? data.counts.avertissements :
              data.counts.resolus;
            return (
              <TouchableOpacity key={t} onPress={() => setFilter(t)} style={[styles.tab, active && styles.tabActive]} testID={`filter-${t}`}>
                <Text style={[styles.tabText, active && { color: COLORS.blue }]}>{t}</Text>
                <View style={[styles.tabBadge, active && { backgroundColor: COLORS.blue }]}>
                  <Text style={[styles.tabBadgeText, active && { color: "#FFF" }]}>{count}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Filters */}
        <View style={[styles.filterRow, isMobile && { flexDirection: "column" }]}>
          <FilterSel label="Type" value="Tous" />
          <FilterSel label="Statut" value="Tous" />
          <FilterSel label="Date" value="Toutes" />
          <View style={styles.searchBar}>
            <Feather name="search" size={14} color={COLORS.textMuted} />
            <Text style={styles.searchPlaceholder}>Rechercher...</Text>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            <View style={[styles.tableHead, isMobile && { display: "none" }]}>
              <Text style={[styles.th, { flex: 2 }]}>Profil</Text>
              <Text style={[styles.th, { flex: 1 }]}>Type</Text>
              <Text style={[styles.th, { flex: 2 }]}>Motif</Text>
              <Text style={[styles.th, { flex: 1 }]}>Statut</Text>
              <Text style={[styles.th, { flex: 1 }]}>Signalé le</Text>
              <Text style={[styles.th, { flex: 1.5 }]}>Signalé par</Text>
              <Text style={[styles.th, { width: 80 }]}>Actions</Text>
            </View>
            {filtered.map((s: any) => (
              <View key={s.id} style={[styles.row, isMobile && { flexDirection: "column", alignItems: "flex-start" }]} testID={`report-${s.id}`}>
                <View style={[styles.cell, { flex: 2, flexDirection: "row", gap: 10, alignItems: "center" }]}>
                  <Avatar name={s.target_name} color={s.target_avatar_color} size={32} />
                  <Text style={styles.rowName}>{s.target_name}</Text>
                </View>
                <View style={[styles.cell, { flex: 1 }]}>
                  <Badge label={s.target_type === "agent" ? "Agent" : "Entreprise"} status={s.target_type === "agent" ? "published" : "validated"} />
                </View>
                <View style={[styles.cell, { flex: 2 }]}>
                  <Text style={styles.motif}>{s.motif}</Text>
                </View>
                <View style={[styles.cell, { flex: 1 }]}>
                  <Badge status={s.statut} />
                </View>
                <View style={[styles.cell, { flex: 1 }]}>
                  <Text style={styles.date}>{s.signalé_le}</Text>
                </View>
                <View style={[styles.cell, { flex: 1.5 }]}>
                  <Text style={styles.date}>{s.signalé_par}</Text>
                </View>
                <View style={[styles.cell, { width: 80 }]}>
                  <Button label="Voir" variant="secondary" size="sm" onPress={() => {}} testID={`view-${s.id}`} />
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </Card>
    </AppShell>
  );
}

function StatCard({ icon, iconColor, bg, label, value, delta, deltaColor }: any) {
  return (
    <Card style={{ flex: 1 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <View style={[styles.statIcon, { backgroundColor: bg }]}>
          <Feather name={icon} size={16} color={iconColor} />
        </View>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={[styles.statDelta, { color: deltaColor }]}>{delta}</Text>
    </Card>
  );
}

function FilterSel({ label, value }: any) {
  return (
    <View style={{ flex: 1, minWidth: 100 }}>
      <Text style={styles.filterLabel}>{label}</Text>
      <View style={styles.filterValue}>
        <Text style={styles.filterValueText}>{value}</Text>
        <Feather name="chevron-down" size={14} color={COLORS.textMuted} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: "row", gap: SPACING.md, marginBottom: SPACING.lg },
  statIcon: { width: 32, height: 32, borderRadius: RADIUS.md, alignItems: "center", justifyContent: "center" },
  statLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },
  statValue: { fontSize: 28, fontWeight: "800", color: COLORS.text, letterSpacing: -0.5, marginTop: SPACING.sm },
  statDelta: { fontSize: 11, fontWeight: "600", marginTop: 4 },

  tabs: { flexDirection: "row", gap: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border, marginBottom: SPACING.md, flexWrap: "wrap" },
  tab: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 10, paddingHorizontal: 4, borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabActive: { borderBottomColor: COLORS.blue },
  tabText: { fontSize: 13, fontWeight: "700", color: COLORS.textMuted },
  tabBadge: { paddingHorizontal: 7, paddingVertical: 1, backgroundColor: "#F1F5F9", borderRadius: 10 },
  tabBadgeText: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted },

  filterRow: { flexDirection: "row", gap: SPACING.sm, marginBottom: SPACING.md, alignItems: "flex-end", flexWrap: "wrap" },
  filterLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600", marginBottom: 6 },
  filterValue: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 10, paddingVertical: 8, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, backgroundColor: "#FFF" },
  filterValueText: { fontSize: 13, color: COLORS.text },
  searchBar: { flex: 2, flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 10, paddingVertical: 9, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, backgroundColor: "#FFF", minWidth: 200 },
  searchPlaceholder: { fontSize: 13, color: COLORS.textSubtle },

  tableHead: { flexDirection: "row", paddingVertical: 10, paddingHorizontal: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: SPACING.sm },
  th: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5 },
  row: { flexDirection: "row", paddingVertical: 12, paddingHorizontal: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: SPACING.sm, alignItems: "center" },
  cell: { justifyContent: "center" },
  rowName: { fontSize: 13, fontWeight: "700", color: COLORS.text },
  motif: { fontSize: 12, color: COLORS.text },
  date: { fontSize: 12, color: COLORS.textMuted },
});

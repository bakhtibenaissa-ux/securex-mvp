// Admin - Validations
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
import { useToast } from "../../src/components/Toast";
import { api } from "../../src/api";

export default function AdminValidations() {
  const { isMobile } = useResponsive();
  const toast = useToast();
  const [data, setData] = useState<any>(null);
  const [tab, setTab] = useState<"entreprises" | "agents">("entreprises");

  useEffect(() => {
    (async () => setData(await api.adminValidations()))();
  }, []);

  if (!data) {
    return <AppShell items={NAV_ADMIN} brand="ADMIN" user={USER_ADMIN} title="Validations"><ActivityIndicator color={COLORS.blue} /></AppShell>;
  }

  const items = tab === "entreprises" ? data.entreprises : data.agents;

  return (
    <AppShell
      items={NAV_ADMIN}
      brand="ADMIN"
      user={USER_ADMIN}
      title="Validations en attente"
      subtitle="Examinez et validez les profils entreprise et agent"
      rightHeader={<Button label="Exporter" icon="download" variant="secondary" size="sm" onPress={() => {}} />}
    >
      {/* Tabs */}
      <Card padding="md" style={{ marginBottom: SPACING.lg }}>
        <View style={styles.tabsRow}>
          <Tab label="Entreprises" count={data.entreprises.length} active={tab === "entreprises"} onPress={() => setTab("entreprises")} />
          <Tab label="Agents" count={data.agents.length} active={tab === "agents"} onPress={() => setTab("agents")} />
        </View>
      </Card>

      <Card>
        {/* Filters row */}
        <View style={[styles.filterRow, isMobile && { flexDirection: "column" }]}>
          <FilterSelect label="Statut" value="Tous" />
          <FilterSelect label="Type" value="Tous" />
          <FilterSelect label="Raison" value="Toutes" />
          <View style={styles.searchBar}>
            <Feather name="search" size={14} color={COLORS.textMuted} />
            <Text style={styles.searchPlaceholder}>Rechercher...</Text>
          </View>
        </View>

        {/* Table header */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            <View style={[styles.tableHead, isMobile && { display: "none" }]}>
              <Text style={[styles.th, { flex: 2 }]}>Profil</Text>
              <Text style={[styles.th, { flex: 1 }]}>Type</Text>
              <Text style={[styles.th, { flex: 2 }]}>Informations</Text>
              <Text style={[styles.th, { flex: 2 }]}>Raison de non-validation</Text>
              <Text style={[styles.th, { flex: 1 }]}>Demandé le</Text>
              <Text style={[styles.th, { width: 200, textAlign: "right" }]}>Actions</Text>
            </View>
            {items.map((it: any) => (
              <View key={it.id} style={[styles.row, isMobile && { flexDirection: "column", alignItems: "flex-start" }]} testID={`validation-${it.id}`}>
                <View style={[styles.cell, { flex: 2, flexDirection: "row", gap: 10, alignItems: "center" }]}>
                  <Avatar
                    name={tab === "entreprises" ? it.name : `${it.first_name} ${it.last_name}`}
                    color={tab === "entreprises" ? it.logo_color : it.avatar_color}
                    size={36}
                  />
                  <View>
                    <Text style={styles.rowName}>{tab === "entreprises" ? it.name : `${it.first_name} ${it.last_name}`}</Text>
                    <Text style={styles.rowSub}>{tab === "entreprises" ? "Entreprise" : `Agent #${it.code}`}</Text>
                  </View>
                </View>
                <View style={[styles.cell, { flex: 1 }]}>
                  <Badge label={tab === "entreprises" ? "Entreprise" : "Agent"} status={tab === "entreprises" ? "validated" : "published"} />
                </View>
                <View style={[styles.cell, { flex: 2 }]}>
                  <Text style={styles.infoBold}>{tab === "entreprises" ? `SIRET : ${it.siret}` : `ID : ${it.code}`}</Text>
                  <Text style={styles.infoSub}>Localisation : {it.city}</Text>
                </View>
                <View style={[styles.cell, { flex: 2 }]}>
                  <View style={styles.reasonChip}>
                    <Feather name="alert-circle" size={11} color={COLORS.red} />
                    <Text style={styles.reasonText}>{it.rejection_reason || "Documents en attente"}</Text>
                  </View>
                </View>
                <View style={[styles.cell, { flex: 1 }]}>
                  <Text style={styles.dateText}>24 mai 2025</Text>
                </View>
                <View style={[styles.cell, { width: 200, flexDirection: "row", gap: 6, justifyContent: "flex-end" }]}>
                  <Button label="Voir" variant="secondary" size="sm" onPress={() => toast.show("Profil ouvert", "Détails affichés", "info")} testID={`view-${it.id}`} />
                  <Button label="Examiner" variant="primary" size="sm" onPress={() => toast.show("Examen ouvert", "Validation en cours", "info")} testID={`examine-${it.id}`} />
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
        <View style={styles.pagination}>
          <Feather name="chevron-left" size={16} color={COLORS.textMuted} />
          <View style={styles.pageActive}><Text style={styles.pageActiveText}>1</Text></View>
          <Text style={styles.pageText}>2</Text>
          <Feather name="chevron-right" size={16} color={COLORS.textMuted} />
        </View>
      </Card>
    </AppShell>
  );
}

function Tab({ label, count, active, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.tab, active && styles.tabActive]} testID={`tab-${label.toLowerCase()}`}>
      <Text style={[styles.tabText, active && { color: COLORS.blue }]}>{label}</Text>
      <View style={[styles.tabBadge, active && { backgroundColor: COLORS.blue }]}>
        <Text style={[styles.tabBadgeText, active && { color: "#FFF" }]}>{count}</Text>
      </View>
    </TouchableOpacity>
  );
}

function FilterSelect({ label, value }: any) {
  return (
    <View style={styles.filterSelect}>
      <Text style={styles.filterLabel}>{label}</Text>
      <View style={styles.filterValue}>
        <Text style={styles.filterValueText}>{value}</Text>
        <Feather name="chevron-down" size={14} color={COLORS.textMuted} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabsRow: { flexDirection: "row", gap: SPACING.lg, borderBottomWidth: 0 },
  tab: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 10, paddingHorizontal: 4, borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabActive: { borderBottomColor: COLORS.blue },
  tabText: { fontSize: 14, fontWeight: "700", color: COLORS.textMuted },
  tabBadge: { paddingHorizontal: 8, paddingVertical: 2, backgroundColor: "#F1F5F9", borderRadius: 10 },
  tabBadgeText: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted },

  filterRow: { flexDirection: "row", gap: SPACING.sm, alignItems: "flex-end", marginBottom: SPACING.md, flexWrap: "wrap" },
  filterSelect: { flex: 1, minWidth: 120 },
  filterLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600", marginBottom: 6 },
  filterValue: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 10, paddingVertical: 8, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, backgroundColor: "#FFF" },
  filterValueText: { fontSize: 13, color: COLORS.text },
  searchBar: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 10, paddingVertical: 9, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, backgroundColor: "#FFF", flex: 2, minWidth: 200 },
  searchPlaceholder: { fontSize: 13, color: COLORS.textSubtle },

  tableHead: { flexDirection: "row", paddingVertical: 10, paddingHorizontal: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: SPACING.sm },
  th: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5 },
  row: { flexDirection: "row", paddingVertical: 12, paddingHorizontal: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: SPACING.sm, alignItems: "center" },
  cell: { justifyContent: "center" },
  rowName: { fontSize: 13, fontWeight: "700", color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  infoBold: { fontSize: 12, color: COLORS.text, fontWeight: "600" },
  infoSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  reasonChip: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: COLORS.redSoft, borderRadius: RADIUS.pill, alignSelf: "flex-start" },
  reasonText: { fontSize: 11, color: COLORS.red, fontWeight: "600" },
  dateText: { fontSize: 12, color: COLORS.textMuted },

  pagination: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: SPACING.sm, paddingTop: SPACING.md },
  pageActive: { width: 26, height: 26, borderRadius: 6, backgroundColor: COLORS.blue, alignItems: "center", justifyContent: "center" },
  pageActiveText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
  pageText: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600", paddingHorizontal: 8 },
});

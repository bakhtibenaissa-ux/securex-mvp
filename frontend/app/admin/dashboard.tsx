// Admin Dashboard - Tour de contrôle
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
import { NAV_ADMIN, USER_ADMIN } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { api } from "../../src/api";

const ICON_MAP: any = { briefcase: "briefcase", "user-plus": "user-plus", flag: "flag", "credit-card": "credit-card", "alert-triangle": "alert-triangle" };

export default function AdminDashboard() {
  const { isMobile } = useResponsive();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    (async () => setData(await api.adminDashboard()))();
  }, []);

  if (!data) {
    return (
      <AppShell items={NAV_ADMIN} brand="ADMIN" user={USER_ADMIN} title="Dashboard Admin">
        <ActivityIndicator color={COLORS.blue} />
      </AppShell>
    );
  }

  return (
    <AppShell
      items={NAV_ADMIN}
      brand="ADMIN"
      user={USER_ADMIN}
      title="Dashboard Admin"
      subtitle="Vue d'ensemble de la plateforme SECUREX Pro"
      rightHeader={
        <View style={{ flexDirection: "row", gap: SPACING.sm }}>
          <View style={styles.datePill}>
            <Feather name="calendar" size={14} color={COLORS.textMuted} />
            <Text style={styles.dateText}>24 mai 2025 – 24 mai 2025</Text>
          </View>
          <Button label="Exporter" icon="download" variant="secondary" size="sm" onPress={() => {}} testID="export-dashboard" />
        </View>
      }
    >
      {/* KPIs row */}
      <View style={[styles.kpiGrid, isMobile && { flexDirection: "column" }]}>
        <KPICard label="Entreprises actives" value="1 248" icon="briefcase" iconBg={COLORS.blueSoft} iconColor={COLORS.blue} delta="+12 aujourd'hui" />
        <KPICard label="Agents actifs" value="5 732" icon="users" iconBg={COLORS.greenSoft} iconColor={COLORS.green} delta="+45 aujourd'hui" />
        <KPICard label="Missions actives" value={data.missions_actives} icon="flag" iconBg="#EDE9FE" iconColor={COLORS.purple} delta="+28 aujourd'hui" />
        <KPICard label="Missions en cours" value={data.missions_en_cours} icon="play-circle" iconBg={COLORS.blueSoft} iconColor={COLORS.blueLight} delta="+18 aujourd'hui" highlighted />
        <KPICard label="Missions urgentes" value={data.missions_urgentes} icon="alert-triangle" iconBg={COLORS.amberSoft} iconColor="#B45309" delta="+6 aujourd'hui" deltaColor={COLORS.amber} />
        <KPICard label="Signalements" value={data.signalements_ouverts} icon="flag" iconBg={COLORS.redSoft} iconColor={COLORS.red} delta="+2 aujourd'hui" deltaColor={COLORS.red} />
        <KPICard label="Taux satisfaction" value={`${data.taux_satisfaction}/5`} icon="star" iconBg={COLORS.amberSoft} iconColor={COLORS.amber} delta="+0,3 ce mois" />
      </View>

      {/* Charts row */}
      <View style={[styles.chartsRow, isMobile && { flexDirection: "column" }]}>
        <Card style={{ flex: 1 }}>
          <View style={styles.cardHead}>
            <Text style={styles.sectionTitle}>Évolution des missions</Text>
            <View style={styles.selectPill}>
              <Text style={styles.selectText}>7 derniers jours</Text>
              <Feather name="chevron-down" size={12} color={COLORS.textMuted} />
            </View>
          </View>
          {/* Simple bar chart visual */}
          <View style={styles.chart}>
            {[120, 280, 450, 350, 240, 580, 720].map((h, i) => (
              <View key={i} style={styles.barWrap}>
                <View style={[styles.bar, { height: h / 8, backgroundColor: COLORS.blue }]} />
                <View style={[styles.bar, { height: (h - 80) / 8, backgroundColor: COLORS.blueLight, marginTop: 2 }]} />
                <Text style={styles.barLabel}>{18 + i} mai</Text>
              </View>
            ))}
          </View>
          <View style={styles.legend}>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: COLORS.blue }]} /><Text style={styles.legendText}>Missions publiées</Text></View>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: COLORS.blueLight }]} /><Text style={styles.legendText}>Missions réalisées</Text></View>
          </View>
        </Card>

        <Card style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Répartition des missions</Text>
          <View style={styles.donutWrap}>
            <View style={styles.donut}>
              <View style={styles.donutInner}>
                <Text style={styles.donutValue}>892</Text>
                <Text style={styles.donutLabel}>Total</Text>
              </View>
            </View>
            <View style={{ flex: 1, gap: 8 }}>
              {data.missions_repartition.map((s: any, i: number) => (
                <View key={i} style={styles.repItem}>
                  <View style={[styles.repDot, { backgroundColor: s.color }]} />
                  <Text style={styles.repLabel}>{s.label}</Text>
                  <Text style={styles.repValue}>{s.value}%</Text>
                </View>
              ))}
            </View>
          </View>
        </Card>

        <Card style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Activité temps réel</Text>
          <View style={{ marginTop: SPACING.sm }}>
            {data.activity_feed.map((a: any, i: number) => (
              <View key={i} style={styles.activityRow}>
                <View style={[styles.actIcon, { backgroundColor: a.color + "20" }]}>
                  <Feather name={ICON_MAP[a.icon] || "circle"} size={14} color={a.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actTitle}>{a.title}</Text>
                  <Text style={styles.actDetail}>{a.detail}</Text>
                </View>
                <Text style={styles.actTime}>{a.time}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>

      {/* Subscriptions row */}
      <View style={[styles.chartsRow, isMobile && { flexDirection: "column" }]}>
        <Card style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Abonnements entreprises</Text>
          <Text style={styles.subscLabel}>Total abonnements</Text>
          <Text style={styles.subscValue}>{data.total_abonnements}</Text>
          <Text style={[styles.subDelta, { color: COLORS.green }]}>+8 cette semaine</Text>
          <View style={styles.subsGrid}>
            <SubCol label="Actifs" value={data.abonnements_actifs} pct="+9,4%" color={COLORS.green} />
            <SubCol label="En attente" value={data.abonnements_en_attente} pct="+4%" color={COLORS.amber} />
            <SubCol label="Expirés" value={data.abonnements_expires} pct="-2%" color={COLORS.red} />
          </View>
        </Card>

        <Card style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Revenus (HT)</Text>
          <Text style={styles.subscLabel}>Ce mois</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={styles.subscValue}>{data.revenus_mois.toLocaleString("fr-FR")} €</Text>
            <Badge label={`+${data.growth_mois}%`} status="validated" />
          </View>
          <View style={{ height: 12 }} />
          <Text style={styles.subscLabel}>Ce trimestre</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={styles.subscValue}>{data.revenus_trimestre.toLocaleString("fr-FR")} €</Text>
            <Badge label={`+${data.growth_trimestre}%`} status="validated" />
          </View>
        </Card>

        <Card style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Top entreprises</Text>
          {data.top_entreprises.map((e: any, i: number) => (
            <View key={i} style={styles.topRow}>
              <Text style={styles.rank}>{i + 1}</Text>
              <Avatar name={e.name} color={e.color} size={28} />
              <Text style={styles.topName}>{e.name}</Text>
              <Text style={styles.topMissions}>{e.missions} missions</Text>
            </View>
          ))}
          <Button label="Voir le classement" variant="secondary" size="sm" fullWidth onPress={() => {}} />
        </Card>
      </View>

      {/* Alerts row */}
      <View style={[styles.alertsRow, isMobile && { flexDirection: "column" }]}>
        <AlertCard color={COLORS.blue} icon="clock" count={12} title="profils en attente de validation" desc="Nécessitent une vérification" cta="Voir les validations" onPress={() => router.push("/admin/validations")} />
        <AlertCard color={COLORS.amber} icon="flag" count={8} title="signalements ouverts" desc="Nécessitent une action" cta="Voir les signalements" onPress={() => router.push("/admin/signalements")} />
        <AlertCard color={COLORS.red} icon="alert-triangle" count={3} title="urgences système" desc="Nécessitent une attention" cta="Voir les urgences" onPress={() => router.push("/admin/urgences")} />
      </View>
    </AppShell>
  );
}

function SubCol({ label, value, pct, color }: any) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.subColLabel}>{label}</Text>
      <Text style={styles.subColValue}>{value}</Text>
      <Text style={[styles.subColPct, { color }]}>{pct}</Text>
    </View>
  );
}

function AlertCard({ color, icon, count, title, desc, cta, onPress }: any) {
  return (
    <Card style={{ flex: 1, borderLeftWidth: 4, borderLeftColor: color }}>
      <View style={{ flexDirection: "row", gap: SPACING.sm, alignItems: "center" }}>
        <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: color + "20", alignItems: "center", justifyContent: "center" }}>
          <Feather name={icon} size={18} color={color} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, fontWeight: "700", color: COLORS.text }}>
            <Text style={{ fontSize: 18, fontWeight: "800", color }}>{count} </Text>
            {title}
          </Text>
          <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{desc}</Text>
        </View>
        <TouchableOpacity onPress={onPress}>
          <Text style={{ color, fontWeight: "700", fontSize: 12 }}>{cta} →</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  datePill: { flexDirection: "row", gap: 8, alignItems: "center", paddingVertical: 8, paddingHorizontal: 14, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, backgroundColor: "#FFF" },
  dateText: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },

  kpiGrid: { flexDirection: "row", gap: SPACING.md, flexWrap: "wrap", marginBottom: SPACING.lg },
  chartsRow: { flexDirection: "row", gap: SPACING.md, marginBottom: SPACING.lg },
  cardHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: SPACING.md },
  sectionTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  selectPill: { flexDirection: "row", gap: 6, alignItems: "center", paddingVertical: 4, paddingHorizontal: 10, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, backgroundColor: "#FFF" },
  selectText: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600" },

  chart: { flexDirection: "row", alignItems: "flex-end", gap: 10, paddingVertical: 16, height: 120 },
  barWrap: { flex: 1, alignItems: "center", justifyContent: "flex-end" },
  bar: { width: 12, borderRadius: 4 },
  barLabel: { fontSize: 10, color: COLORS.textMuted, marginTop: 6 },
  legend: { flexDirection: "row", gap: SPACING.md, marginTop: SPACING.sm },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 11, color: COLORS.textMuted },

  donutWrap: { flexDirection: "row", alignItems: "center", gap: SPACING.md, marginTop: SPACING.sm },
  donut: { width: 110, height: 110, borderRadius: 55, borderWidth: 14, borderColor: COLORS.blue, borderTopColor: COLORS.purple, borderRightColor: COLORS.green, alignItems: "center", justifyContent: "center" },
  donutInner: { alignItems: "center" },
  donutValue: { fontSize: 20, fontWeight: "800", color: COLORS.text },
  donutLabel: { fontSize: 10, color: COLORS.textMuted, fontWeight: "600", textTransform: "uppercase" },
  repItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  repDot: { width: 10, height: 10, borderRadius: 5 },
  repLabel: { flex: 1, fontSize: 12, color: COLORS.text },
  repValue: { fontSize: 12, fontWeight: "700", color: COLORS.textMuted },

  activityRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: 8, borderTopWidth: 1, borderTopColor: COLORS.border },
  actIcon: { width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  actTitle: { fontSize: 12, fontWeight: "700", color: COLORS.text },
  actDetail: { fontSize: 11, color: COLORS.textMuted, marginTop: 1 },
  actTime: { fontSize: 11, color: COLORS.textSubtle, fontWeight: "500" },

  subscLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600", marginTop: SPACING.sm },
  subscValue: { fontSize: 28, fontWeight: "800", color: COLORS.text, letterSpacing: -0.5 },
  subDelta: { fontSize: 12, fontWeight: "600", marginTop: 2 },
  subsGrid: { flexDirection: "row", gap: SPACING.md, marginTop: SPACING.md, paddingTop: SPACING.md, borderTopWidth: 1, borderTopColor: COLORS.border },
  subColLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600" },
  subColValue: { fontSize: 20, fontWeight: "800", color: COLORS.text, marginTop: 2 },
  subColPct: { fontSize: 12, fontWeight: "700", marginTop: 2 },

  topRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: 8, borderTopWidth: 1, borderTopColor: COLORS.border },
  rank: { fontSize: 14, fontWeight: "800", color: COLORS.textMuted, width: 20 },
  topName: { flex: 1, fontSize: 13, fontWeight: "600", color: COLORS.text },
  topMissions: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },

  alertsRow: { flexDirection: "row", gap: SPACING.md },
});

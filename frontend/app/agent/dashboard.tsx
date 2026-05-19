// Agent Dashboard
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { Avatar } from "../../src/components/Avatar";
import { Badge } from "../../src/components/Badge";
import { Button } from "../../src/components/Button";
import { KPICard } from "../../src/components/KPICard";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_AGENT, USER_AGENT } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { api } from "../../src/api";

export default function DashboardAgent() {
  const { isMobile } = useResponsive();
  const [agent, setAgent] = useState<any>(null);
  const [missions, setMissions] = useState<any[]>([]);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    (async () => {
      const list = await api.agents();
      setAgent(list.find((a: any) => a.code === "AGT-4587") || list[0]);
      setMissions(await api.missions({ limit: 6 }));
    })();
  }, []);

  if (!agent) {
    return (
      <AppShell items={NAV_AGENT} brand="AGENT" user={USER_AGENT} title="Chargement...">
        <ActivityIndicator color={COLORS.blue} />
      </AppShell>
    );
  }

  return (
    <AppShell
      items={NAV_AGENT}
      brand="AGENT"
      user={USER_AGENT}
      title={`Bonjour ${agent.first_name} 👋`}
      subtitle="Voici un résumé de votre activité"
      rightHeader={
        <View style={{ flexDirection: "row", gap: SPACING.sm, alignItems: "center" }}>
          <TouchableOpacity
            onPress={() => setAvailable(!available)}
            style={[styles.statusPill, { backgroundColor: available ? COLORS.greenSoft : "#F1F5F9" }]}
            testID="toggle-availability"
          >
            <View style={[styles.statusDot, { backgroundColor: available ? COLORS.green : COLORS.textMuted }]} />
            <Text style={[styles.statusText, { color: available ? COLORS.green : COLORS.textMuted }]}>
              {available ? "Disponible" : "Indisponible"}
            </Text>
          </TouchableOpacity>
        </View>
      }
    >
      {/* Profile header */}
      <Card style={{ marginBottom: SPACING.lg }}>
        <View style={[styles.profileHead, isMobile && { flexDirection: "column", alignItems: "flex-start" }]}>
          <Avatar name={`${agent.first_name} ${agent.last_name}`} color={agent.avatar_color} size={72} />
          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: "row", gap: SPACING.sm, alignItems: "center", flexWrap: "wrap" }}>
              <Text style={styles.name}>{agent.first_name} {agent.last_name}</Text>
              <Feather name="check-circle" size={18} color={COLORS.blue} />
            </View>
            <Text style={styles.job}>{agent.job_primary}</Text>
            <View style={styles.contactRow}>
              <View style={styles.contact}><Feather name="phone" size={12} color={COLORS.textMuted} /><Text style={styles.contactText}>{agent.phone}</Text></View>
              <View style={styles.contact}><Feather name="mail" size={12} color={COLORS.textMuted} /><Text style={styles.contactText}>{agent.email}</Text></View>
              <View style={styles.contact}><Feather name="map-pin" size={12} color={COLORS.textMuted} /><Text style={styles.contactText}>{agent.city}, France</Text></View>
            </View>
            <View style={{ flexDirection: "row", gap: SPACING.sm, marginTop: SPACING.sm }}>
              {agent.is_internal ? <Badge status="validated" label="AGENT INTERNE" icon="shield" /> : <Badge status="completed" label="AGENT EXTERNE" />}
              <Text style={styles.contractInfo}>{agent.company_attached ? `Sous contrat avec ${agent.company_attached}` : "Travailleur indépendant"}</Text>
            </View>
          </View>
          <View style={[styles.ratingBox, isMobile && { width: "100%" }]}>
            <Text style={styles.ratingLabel}>Note opérationnelle</Text>
            <View style={styles.ratingValue}>
              <Feather name="star" size={20} color="#F59E0B" />
              <Text style={styles.ratingNumber}>{agent.rating}<Text style={{ fontSize: 14, color: COLORS.textMuted }}> /5</Text></Text>
            </View>
            <Text style={styles.ratingSub}>Basée sur {agent.missions_done} évaluations</Text>
            <Text style={styles.lastUpdate}>Mise à jour : {agent.last_update}</Text>
          </View>
        </View>
      </Card>

      {/* KPIs */}
      <View style={[styles.kpiGrid, isMobile && { flexDirection: "column" }]}>
        <KPICard label="Missions acceptées" value={agent.missions_done} icon="check-square" iconBg={COLORS.blueSoft} iconColor={COLORS.blue} delta="Total cumulé" />
        <KPICard label="En cours" value={3} icon="clock" iconBg={COLORS.amberSoft} iconColor="#B45309" delta="Actuellement" deltaColor={COLORS.textMuted} />
        <KPICard label="Missions passées" value={agent.missions_done - 3} icon="archive" iconBg={COLORS.greenSoft} iconColor={COLORS.green} delta="Terminées" deltaColor={COLORS.textMuted} />
        <KPICard label="Taux acceptation" value={`${agent.acceptance_rate}%`} icon="trending-up" iconBg="#EDE9FE" iconColor={COLORS.purple} delta="Excellent" />
        <KPICard label="Temps de réponse" value={`${agent.response_time_min} min`} icon="zap" iconBg={COLORS.amberSoft} iconColor="#B45309" delta="Moyenne" deltaColor={COLORS.textMuted} />
      </View>

      {/* Missions en cours + Info pro */}
      <View style={[styles.row2, isMobile && { flexDirection: "column" }]}>
        <Card style={{ flex: 1.4 }}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Missions en cours</Text>
            <Button label="Voir toutes" variant="ghost" size="sm" iconRight="chevron-right" onPress={() => router.push("/agent/missions")} />
          </View>
          {missions.slice(0, 3).map((m) => (
            <TouchableOpacity key={m.id} style={styles.missionItem} onPress={() => router.push(`/agent/mission/${m.id}` as any)} testID={`agent-mission-${m.code}`}>
              <View style={[styles.dot, { backgroundColor: m.urgent ? COLORS.red : COLORS.green }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.missionTitle}>{m.title}</Text>
                <Text style={styles.missionLoc}>{m.location} – {m.city}</Text>
                <Badge status={m.urgent ? "urgent" : "in_progress"} size="sm" />
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={styles.missionDate}>{m.start_date}</Text>
                <Text style={styles.missionTime}>{m.start_time} – {m.end_time}</Text>
              </View>
              <Feather name="chevron-right" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </Card>

        <Card style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Informations professionnelles</Text>
          <View style={{ gap: 10, marginTop: SPACING.sm }}>
            <InfoRow label="Métiers" value={`${agent.job_primary}${agent.job_secondary ? ", " + agent.job_secondary : ""}`} />
            <InfoRow label="Expérience" value={`${agent.experience_years} ans`} />
            <InfoRow label="Certifications" value={agent.certifications.join(", ")} />
            <InfoRow label="Zone d'intervention" value={`${agent.city} & ${agent.region} (50 km)`} />
            <InfoRow label="Langues" value={agent.languages.join(", ")} />
            <InfoRow label="Permis" value={agent.permits.join(", ")} />
          </View>
        </Card>
      </View>

      {/* Documents + Dispo + Missions passées */}
      <View style={[styles.row3, isMobile && { flexDirection: "column" }]}>
        <Card>
          <Text style={styles.sectionTitle}>Documents</Text>
          {[
            { name: "Carte professionnelle", valid: "12/06/2026" },
            { name: "SSIAP 1", valid: "08/09/2025" },
            { name: "SST", valid: "15/11/2025" },
            { name: "Pièce d'identité", valid: "22/08/2030" },
          ].map((d, i) => (
            <View key={i} style={styles.docRow}>
              <View style={styles.docIcon}>
                <Feather name="file-text" size={14} color={COLORS.blue} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.docName}>{d.name}</Text>
                <Text style={styles.docValid}>Valide jusqu'au {d.valid}</Text>
              </View>
              <Feather name="check-circle" size={16} color={COLORS.green} />
            </View>
          ))}
        </Card>
        <Card>
          <Text style={styles.sectionTitle}>Disponibilités</Text>
          <Text style={styles.docName}>Prochaine disponibilité</Text>
          <Text style={styles.dispoDate}>26 mai 2025</Text>
          <Text style={styles.dispoTime}>08:00</Text>
          <Text style={[styles.docName, { marginTop: SPACING.md }]}>Jours disponibles</Text>
          <View style={styles.daysRow}>
            {["Lun", "Mar", "Mer", "Jeu", "Ven"].map((d) => (
              <View key={d} style={[styles.dayPill, { backgroundColor: COLORS.blueSoft }]}>
                <Text style={[styles.dayText, { color: COLORS.blue }]}>{d}</Text>
              </View>
            ))}
            {["Sam", "Dim"].map((d) => (
              <View key={d} style={styles.dayPill}>
                <Text style={[styles.dayText, { color: COLORS.textSubtle }]}>{d}</Text>
              </View>
            ))}
          </View>
        </Card>
        <Card>
          <Text style={styles.sectionTitle}>Missions passées</Text>
          {[
            { title: "Agent de sécurité – Magasin", company: "Carrefour Market – Bordeaux", date: "22 mai 2025" },
            { title: "Surveillance – Chantier", company: "VINCI Construction – Bègles", date: "20 mai 2025" },
            { title: "Rondier de nuit", company: "Securitas – Bordeaux Lac", date: "18 mai 2025" },
          ].map((m, i) => (
            <View key={i} style={styles.pastMission}>
              <View style={styles.docIcon}><Feather name="briefcase" size={14} color={COLORS.green} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.docName}>{m.title}</Text>
                <Text style={styles.docValid}>{m.company} • {m.date}</Text>
              </View>
              <Badge status="completed" label="Terminée" />
            </View>
          ))}
        </Card>
      </View>
    </AppShell>
  );
}

function InfoRow({ label, value }: any) {
  return (
    <View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  statusPill: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 13, fontWeight: "700" },

  profileHead: { flexDirection: "row", gap: SPACING.lg, alignItems: "center" },
  name: { fontSize: 22, fontWeight: "800", color: COLORS.text },
  job: { fontSize: 14, color: COLORS.textMuted, fontWeight: "500" },
  contactRow: { flexDirection: "row", gap: SPACING.md, flexWrap: "wrap", marginTop: 4 },
  contact: { flexDirection: "row", alignItems: "center", gap: 4 },
  contactText: { fontSize: 12, color: COLORS.textMuted },
  contractInfo: { fontSize: 12, color: COLORS.textMuted, fontStyle: "italic" },
  ratingBox: { alignItems: "flex-start", borderLeftWidth: 1, borderLeftColor: COLORS.border, paddingLeft: SPACING.lg, minWidth: 200 },
  ratingLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },
  ratingValue: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  ratingNumber: { fontSize: 28, fontWeight: "800", color: COLORS.text, letterSpacing: -0.5 },
  ratingSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  lastUpdate: { fontSize: 11, color: COLORS.textSubtle, marginTop: 6 },

  kpiGrid: { flexDirection: "row", gap: SPACING.md, flexWrap: "wrap", marginBottom: SPACING.lg },
  row2: { flexDirection: "row", gap: SPACING.md, marginBottom: SPACING.lg },
  row3: { flexDirection: "row", gap: SPACING.md },

  sectionHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: SPACING.sm },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  missionItem: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: 10, borderTopWidth: 1, borderTopColor: COLORS.border },
  dot: { width: 8, height: 8, borderRadius: 4 },
  missionTitle: { fontSize: 13, fontWeight: "700", color: COLORS.text, marginBottom: 2 },
  missionLoc: { fontSize: 11, color: COLORS.textMuted, marginBottom: 4 },
  missionDate: { fontSize: 12, fontWeight: "700", color: COLORS.text },
  missionTime: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },

  infoLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600", marginBottom: 2 },
  infoValue: { fontSize: 13, color: COLORS.text, fontWeight: "600" },

  docRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: 8 },
  docIcon: { width: 28, height: 28, borderRadius: RADIUS.md, backgroundColor: COLORS.blueSoft, alignItems: "center", justifyContent: "center" },
  docName: { fontSize: 12, fontWeight: "700", color: COLORS.text },
  docValid: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  dispoDate: { fontSize: 22, fontWeight: "800", color: COLORS.text, marginTop: 6 },
  dispoTime: { fontSize: 14, color: COLORS.textMuted },
  daysRow: { flexDirection: "row", gap: 6, flexWrap: "wrap", marginTop: 6 },
  dayPill: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: RADIUS.pill, backgroundColor: "#F1F5F9" },
  dayText: { fontSize: 11, fontWeight: "700" },
  pastMission: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: 8 },
});

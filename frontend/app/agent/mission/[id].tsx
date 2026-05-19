// Réception mission - détail avec Accepter / Refuser
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { AppShell } from "../../../src/components/AppShell";
import { Card } from "../../../src/components/Card";
import { Badge } from "../../../src/components/Badge";
import { Button } from "../../../src/components/Button";
import { COLORS, RADIUS, SPACING } from "../../../src/theme";
import { NAV_AGENT, USER_AGENT } from "../../../src/navConfig";
import { useResponsive } from "../../../src/useResponsive";
import { useToast } from "../../../src/components/Toast";
import { api } from "../../../src/api";

export default function MissionDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isMobile } = useResponsive();
  const toast = useToast();
  const [m, setM] = useState<any>(null);
  const [done, setDone] = useState<"accept" | "reject" | null>(null);

  useEffect(() => {
    (async () => setM(await api.mission(id)))();
  }, [id]);

  if (!m) {
    return (
      <AppShell items={NAV_AGENT} brand="AGENT" user={USER_AGENT} title="Chargement...">
        <ActivityIndicator color={COLORS.blue} />
      </AppShell>
    );
  }

  const accept = async () => {
    await api.acceptMission(m.id);
    setDone("accept");
    toast.show("Mission acceptée ✅", "L'entreprise vient d'être notifiée.", "success");
  };
  const reject = async () => {
    await api.rejectMission(m.id);
    setDone("reject");
    toast.show("Mission refusée", "Vous pouvez en consulter d'autres.", "info");
  };

  return (
    <AppShell
      items={NAV_AGENT}
      brand="AGENT"
      user={USER_AGENT}
      title={m.title}
      subtitle={`Mission ${m.code} • Reçue il y a 12 min`}
      rightHeader={
        <Button label="Retour" icon="arrow-left" variant="secondary" size="sm" onPress={() => router.back()} testID="back-missions" />
      }
    >
      <Card style={{ marginBottom: SPACING.lg, borderLeftWidth: 4, borderLeftColor: m.urgent ? COLORS.red : COLORS.blue }}>
        <View style={[styles.head, isMobile && { flexDirection: "column", alignItems: "flex-start" }]}>
          <View style={[styles.logo, { backgroundColor: m.company_logo_color }]}>
            <Text style={styles.logoText}>{m.company_name[0]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.companyName}>{m.company_name}</Text>
            <Text style={styles.title}>{m.title}</Text>
            <View style={{ flexDirection: "row", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
              {m.urgent && <Badge status="urgent" icon="alert-triangle" />}
              <Badge status="published" icon="send" label="DIFFUSÉE" />
              <Badge label={`${m.agents_notified} notifiés`} status="completed" />
            </View>
          </View>
          <View style={[styles.rateBox, isMobile && { width: "100%" }]}>
            <Text style={styles.rateLabel}>Rémunération</Text>
            <Text style={styles.rateValue}>{m.hourly_rate}€<Text style={{ fontSize: 14, color: COLORS.textMuted }}> /heure</Text></Text>
            <Text style={styles.rateSub}>Total estimé : {m.estimated_total}€</Text>
          </View>
        </View>
      </Card>

      <View style={[styles.row, isMobile && { flexDirection: "column" }]}>
        <Card style={{ flex: 1.4 }}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.desc}>{m.description}</Text>

          <Text style={[styles.sectionTitle, { marginTop: SPACING.lg }]}>Informations mission</Text>
          <View style={styles.infoGrid}>
            <Info icon="map-pin" label="Lieu" value={m.location} />
            <Info icon="map" label="Ville" value={`${m.city}, ${m.region}`} />
            <Info icon="calendar" label="Dates" value={`${m.start_date} → ${m.end_date}`} />
            <Info icon="clock" label="Horaires" value={`${m.start_time} - ${m.end_time}`} />
            <Info icon="file-text" label="Type contrat" value={m.contract_type} />
            <Info icon="briefcase" label="Métier" value={m.job} />
          </View>

          {m.consignes ? (
            <>
              <Text style={[styles.sectionTitle, { marginTop: SPACING.lg }]}>Consignes</Text>
              <View style={styles.consigneBox}>
                <Feather name="alert-circle" size={16} color="#B45309" />
                <Text style={styles.consigneText}>{m.consignes}</Text>
              </View>
            </>
          ) : null}
        </Card>

        <Card style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Profil requis</Text>
          <View style={{ gap: SPACING.sm, marginTop: SPACING.sm }}>
            <ReqRow label="Expérience min" value={`${m.experience_min} ans`} icon="briefcase" />
            <ReqRow label="Formation" value={m.formation_level} icon="award" />
            <ReqRow label="Langues" value={m.languages_required.join(", ") || "—"} icon="globe" />
            <ReqRow label="Permis" value={m.permits_required.join(", ") || "—"} icon="key" />
            <ReqRow label="Certifications" value={m.certifications_required.join(", ") || "—"} icon="check-square" />
          </View>

          <Text style={[styles.sectionTitle, { marginTop: SPACING.lg }]}>Compétences</Text>
          <View style={styles.chips}>
            {m.skills.map((s: string, i: number) => (
              <View key={i} style={styles.chip}>
                <Text style={styles.chipText}>{s}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>

      {/* Actions */}
      {done ? (
        <Card style={{ marginTop: SPACING.lg, backgroundColor: done === "accept" ? COLORS.greenSoft : "#F1F5F9", borderColor: done === "accept" ? COLORS.green : COLORS.border }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: SPACING.md }}>
            <View style={[styles.doneIcon, { backgroundColor: done === "accept" ? COLORS.green : COLORS.textMuted }]}>
              <Feather name={done === "accept" ? "check" : "x"} size={18} color="#FFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.doneTitle, { color: done === "accept" ? COLORS.green : COLORS.textMuted }]}>
                {done === "accept" ? "Mission acceptée ✅" : "Mission refusée"}
              </Text>
              <Text style={styles.doneDesc}>
                {done === "accept"
                  ? "L'entreprise a été notifiée. Bonne mission !"
                  : "Vous pouvez consulter d'autres missions adaptées."}
              </Text>
            </View>
            <Button label="Voir mes missions" variant="primary" size="sm" onPress={() => router.push("/agent/missions")} />
          </View>
        </Card>
      ) : (
        <Card style={{ marginTop: SPACING.lg }}>
          <View style={[styles.actions, isMobile && { flexDirection: "column" }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.actTitle}>Souhaitez-vous accepter cette mission ?</Text>
              <Text style={styles.actDesc}>Une réponse rapide augmente votre taux d'acceptation.</Text>
            </View>
            <View style={{ flexDirection: "row", gap: SPACING.sm }}>
              <Button label="Refuser" variant="secondary" icon="x" onPress={reject} testID="reject-mission" />
              <Button label="Accepter la mission" variant="success" icon="check" onPress={accept} testID="accept-mission" />
            </View>
          </View>
        </Card>
      )}
    </AppShell>
  );
}

function Info({ icon, label, value }: any) {
  return (
    <View style={styles.info}>
      <View style={styles.infoIcon}><Feather name={icon} size={14} color={COLORS.blue} /></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

function ReqRow({ label, value, icon }: any) {
  return (
    <View style={{ flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
      <Feather name={icon} size={14} color={COLORS.textMuted} style={{ marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: "row", gap: SPACING.md, alignItems: "center" },
  logo: { width: 56, height: 56, borderRadius: RADIUS.lg, alignItems: "center", justifyContent: "center" },
  logoText: { color: "#FFF", fontSize: 24, fontWeight: "800" },
  companyName: { fontSize: 13, fontWeight: "700", color: COLORS.textMuted, letterSpacing: 0.5, textTransform: "uppercase" },
  title: { fontSize: 22, fontWeight: "800", color: COLORS.text, marginTop: 2 },
  rateBox: { borderLeftWidth: 1, borderLeftColor: COLORS.border, paddingLeft: SPACING.md, minWidth: 180 },
  rateLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },
  rateValue: { fontSize: 26, fontWeight: "800", color: COLORS.green, letterSpacing: -0.5, marginTop: 2 },
  rateSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 4 },

  row: { flexDirection: "row", gap: SPACING.md },
  sectionTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text, marginBottom: SPACING.sm, textTransform: "uppercase", letterSpacing: 0.5 },
  desc: { fontSize: 14, color: COLORS.textMuted, lineHeight: 21 },

  infoGrid: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.md },
  info: { flexBasis: 200, flexGrow: 1, flexDirection: "row", gap: 10, alignItems: "flex-start" },
  infoIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.blueSoft, alignItems: "center", justifyContent: "center" },
  infoLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600" },
  infoValue: { fontSize: 13, color: COLORS.text, fontWeight: "600", marginTop: 2 },

  consigneBox: { flexDirection: "row", gap: SPACING.sm, padding: SPACING.md, backgroundColor: COLORS.amberSoft, borderRadius: RADIUS.md, alignItems: "flex-start" },
  consigneText: { flex: 1, fontSize: 13, color: "#B45309", lineHeight: 19 },

  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  chip: { paddingHorizontal: 10, paddingVertical: 5, backgroundColor: COLORS.blueSoft, borderRadius: RADIUS.pill },
  chipText: { fontSize: 12, color: COLORS.blue, fontWeight: "600" },

  actions: { flexDirection: "row", alignItems: "center", gap: SPACING.md },
  actTitle: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  actDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },

  doneIcon: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  doneTitle: { fontSize: 16, fontWeight: "800" },
  doneDesc: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
});

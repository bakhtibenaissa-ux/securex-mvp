// Résultats matching - cœur du produit
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { Badge } from "../../src/components/Badge";
import { Avatar } from "../../src/components/Avatar";
import { Button } from "../../src/components/Button";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_ENTREPRISE, USER_ENTREPRISE } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { useToast } from "../../src/components/Toast";
import { api } from "../../src/api";

const FILTERS = ["Tous", "Disponibles", "Internes", "Externes", "< 10 km", "Favoris"];

export default function Matching() {
  const { missionId } = useLocalSearchParams<{ missionId?: string }>();
  const { isMobile } = useResponsive();
  const toast = useToast();
  const [agents, setAgents] = useState<any[]>([]);
  const [mission, setMission] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    (async () => {
      try {
        if (missionId) {
          const m = await api.mission(missionId);
          setMission(m);
          const matched = await api.matching(missionId);
          setAgents(matched);
        } else {
          // No mission ID - show all validated agents with mocked scores
          const list = await api.agents({ status: "validated" });
          setAgents(list.map((a, i) => ({ ...a, match_score: 95 - i * 3 })));
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [missionId]);

  const filtered = agents.filter((a) => {
    if (activeFilter === "Disponibles") return a.available;
    if (activeFilter === "Internes") return a.is_internal;
    if (activeFilter === "Externes") return !a.is_internal;
    if (activeFilter === "< 10 km") return a.distance_km < 10;
    if (activeFilter === "Favoris") return favorites.has(a.id);
    return true;
  });

  const toggleFav = (id: string) => {
    setFavorites((s) => {
      const ns = new Set(s);
      if (ns.has(id)) ns.delete(id);
      else ns.add(id);
      return ns;
    });
  };

  return (
    <AppShell
      items={NAV_ENTREPRISE}
      brand="PRO"
      user={USER_ENTREPRISE}
      title="Résultats du matching"
      subtitle={mission ? `Mission ${mission.code} — ${mission.title}` : `Agents qualifiés disponibles`}
      rightHeader={
        <Button label="Filtres avancés" icon="sliders" variant="secondary" size="sm" onPress={() => {}} testID="filter-advanced" />
      }
    >
      {/* Mission summary */}
      {mission && (
        <Card style={{ marginBottom: SPACING.lg, borderLeftWidth: 4, borderLeftColor: mission.urgent ? COLORS.red : COLORS.blue }}>
          <View style={{ flexDirection: isMobile ? "column" : "row", gap: SPACING.md, alignItems: isMobile ? "flex-start" : "center" }}>
            <View style={[styles.companyLogo, { backgroundColor: mission.company_logo_color }]}>
              <Feather name="briefcase" size={20} color="#FFF" />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: "row", gap: SPACING.sm, alignItems: "center", flexWrap: "wrap" }}>
                <Text style={styles.misTitle}>{mission.title}</Text>
                {mission.urgent && <Badge status="urgent" />}
                <Badge status="published" />
              </View>
              <Text style={styles.misSub}>{mission.company_name} • {mission.city} • {mission.start_date} • {mission.start_time}-{mission.end_time}</Text>
            </View>
            <View style={styles.misStats}>
              <Text style={styles.misStatValue}>{mission.agents_notified}</Text>
              <Text style={styles.misStatLabel}>Agents notifiés</Text>
            </View>
            <View style={styles.misStats}>
              <Text style={[styles.misStatValue, { color: COLORS.green }]}>{filtered.length}</Text>
              <Text style={styles.misStatLabel}>Profils compatibles</Text>
            </View>
          </View>
        </Card>
      )}

      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: SPACING.md }} contentContainerStyle={styles.filterBar}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setActiveFilter(f)}
            style={[styles.filterPill, activeFilter === f && styles.filterPillActive]}
            testID={`filter-${f}`}
          >
            <Text style={[styles.filterText, activeFilter === f && { color: "#FFF" }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results */}
      {loading ? (
        <ActivityIndicator color={COLORS.blue} />
      ) : (
        <View style={{ gap: SPACING.md }} testID="matching-results">
          {filtered.length === 0 ? (
            <Card>
              <Text style={{ textAlign: "center", color: COLORS.textMuted, padding: SPACING.lg }}>
                Aucun agent ne correspond à ce filtre.
              </Text>
            </Card>
          ) : filtered.map((a) => (
            <Card key={a.id} testID={`agent-card-${a.code}`}>
              <View style={[styles.agentRow, isMobile && { flexDirection: "column", alignItems: "flex-start" }]}>
                <Avatar name={`${a.first_name} ${a.last_name}`} color={a.avatar_color} size={56} />
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={{ flexDirection: "row", gap: SPACING.sm, alignItems: "center", flexWrap: "wrap" }}>
                    <Text style={styles.agentName}>{a.first_name} {a.last_name}</Text>
                    <Badge label={`#${a.code}`} status="completed" />
                    {a.is_internal ? (
                      <Badge label="INTERNE" status="validated" icon="shield" />
                    ) : (
                      <Badge label="EXTERNE" status="completed" icon="globe" />
                    )}
                  </View>
                  <Text style={styles.agentJob}>{a.job_primary}{a.job_secondary ? ` · ${a.job_secondary}` : ""}</Text>
                  <View style={styles.metaRow}>
                    <MetaItem icon="map-pin" text={`${a.city} · ${a.distance_km} km`} />
                    <MetaItem icon="briefcase" text={`${a.experience_years} ans d'exp.`} />
                    <MetaItem icon="clock" text={`Rép. ~${a.response_time_min} min`} />
                    <MetaItem icon="star" text={`${a.rating}/5 (${a.acceptance_rate}%)`} />
                  </View>
                  <View style={styles.chipRow}>
                    {a.certifications.slice(0, 4).map((c: string, i: number) => (
                      <View key={i} style={styles.chip}>
                        <Feather name="check" size={10} color={COLORS.green} />
                        <Text style={styles.chipText}>{c}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View style={[styles.scoreBox, !isMobile && { alignItems: "center" }]}>
                  <ScoreCircle score={a.match_score} />
                  <View style={{ flexDirection: "row", gap: SPACING.sm, marginTop: SPACING.sm, flexWrap: "wrap" }}>
                    <TouchableOpacity
                      onPress={() => toggleFav(a.id)}
                      style={[styles.iconBtn, favorites.has(a.id) && { backgroundColor: COLORS.amberSoft, borderColor: COLORS.amber }]}
                      testID={`fav-${a.code}`}
                    >
                      <Feather name="star" size={16} color={favorites.has(a.id) ? COLORS.amber : COLORS.textMuted} />
                    </TouchableOpacity>
                    <Button
                      label="Voir profil"
                      size="sm"
                      variant="secondary"
                      onPress={() => toast.show("Profil consulté", `${a.first_name} ${a.last_name}`, "info")}
                      testID={`view-${a.code}`}
                    />
                    <Button
                      label="Contacter"
                      size="sm"
                      variant="primary"
                      icon="send"
                      onPress={() => toast.show("Mission proposée", `Notification envoyée à ${a.first_name}`, "success")}
                      testID={`contact-${a.code}`}
                    />
                  </View>
                </View>
              </View>
            </Card>
          ))}
        </View>
      )}
    </AppShell>
  );
}

function MetaItem({ icon, text }: any) {
  return (
    <View style={styles.metaItem}>
      <Feather name={icon} size={12} color={COLORS.textMuted} />
      <Text style={styles.metaText}>{text}</Text>
    </View>
  );
}

function ScoreCircle({ score }: { score: number }) {
  const color = score >= 90 ? COLORS.green : score >= 75 ? COLORS.blue : score >= 60 ? COLORS.amber : COLORS.red;
  return (
    <View style={[styles.scoreCircle, { borderColor: color }]}>
      <Text style={[styles.scoreText, { color }]}>{score}%</Text>
      <Text style={styles.scoreLabel}>Match</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  companyLogo: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  misTitle: { fontSize: 18, fontWeight: "800", color: COLORS.text },
  misSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  misStats: { alignItems: "center", paddingHorizontal: SPACING.md, borderLeftWidth: 1, borderLeftColor: COLORS.border },
  misStatValue: { fontSize: 22, fontWeight: "800", color: COLORS.blue },
  misStatLabel: { fontSize: 10, color: COLORS.textMuted, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5, marginTop: 2 },

  filterBar: { gap: 8, paddingRight: SPACING.md },
  filterPill: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, backgroundColor: "#FFF" },
  filterPillActive: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  filterText: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted },

  agentRow: { flexDirection: "row", gap: SPACING.md, alignItems: "flex-start" },
  agentName: { fontSize: 16, fontWeight: "800", color: COLORS.text },
  agentJob: { fontSize: 13, color: COLORS.textMuted, fontWeight: "500" },
  metaRow: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.md, marginTop: 6 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontSize: 12, color: COLORS.textMuted },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
  chip: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: COLORS.greenSoft, borderRadius: RADIUS.pill },
  chipText: { fontSize: 11, color: COLORS.green, fontWeight: "600" },
  scoreBox: { alignItems: "flex-end" },
  scoreCircle: { width: 64, height: 64, borderRadius: 32, borderWidth: 3, alignItems: "center", justifyContent: "center" },
  scoreText: { fontSize: 16, fontWeight: "800", letterSpacing: -0.5 },
  scoreLabel: { fontSize: 9, color: COLORS.textMuted, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5 },
  iconBtn: { width: 36, height: 36, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, alignItems: "center", justifyContent: "center", backgroundColor: "#FFF" },
});

// Recherche profil agent (sans publication mission)
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { Avatar } from "../../src/components/Avatar";
import { Badge } from "../../src/components/Badge";
import { Button } from "../../src/components/Button";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_ENTREPRISE, USER_ENTREPRISE } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { api } from "../../src/api";
import { useToast } from "../../src/components/Toast";

export default function Recherche() {
  const { isMobile } = useResponsive();
  const toast = useToast();
  const [job, setJob] = useState("");
  const [skill, setSkill] = useState("");
  const [city, setCity] = useState("");
  const [agents, setAgents] = useState<any[]>([]);

  useEffect(() => {
    (async () => setAgents(await api.agents({ status: "validated" })))();
  }, []);

  const filtered = agents.filter((a) => {
    const j = !job || a.job_primary.toLowerCase().includes(job.toLowerCase());
    const s = !skill || a.certifications.join(",").toLowerCase().includes(skill.toLowerCase());
    const c = !city || a.city.toLowerCase().includes(city.toLowerCase());
    return j && s && c;
  });

  return (
    <AppShell
      items={NAV_ENTREPRISE}
      brand="PRO"
      user={USER_ENTREPRISE}
      title="Recherche profil agent"
      subtitle="Trouvez l'agent idéal dans notre base qualifiée"
    >
      {/* Search bar */}
      <Card style={{ marginBottom: SPACING.lg }}>
        <View style={[styles.searchRow, isMobile && { flexDirection: "column" }]}>
          <SearchField icon="briefcase" placeholder="Métier (ex: agent de sécurité)" value={job} onChangeText={setJob} />
          <SearchField icon="award" placeholder="Compétence / certification" value={skill} onChangeText={setSkill} />
          <SearchField icon="map-pin" placeholder="Ville ou région" value={city} onChangeText={setCity} />
          <Button label="Rechercher" icon="search" variant="primary" onPress={() => toast.show("Recherche effectuée", `${filtered.length} profils trouvés`, "info")} testID="search-btn" />
        </View>
      </Card>

      {/* Active filters */}
      <View style={styles.activeFilters}>
        <Text style={styles.resultCount}>{filtered.length} profils trouvés</Text>
        <View style={{ flexDirection: "row", gap: SPACING.sm, flexWrap: "wrap" }}>
          {job && <FilterChip label={`Métier : ${job}`} onClose={() => setJob("")} />}
          {skill && <FilterChip label={`Skill : ${skill}`} onClose={() => setSkill("")} />}
          {city && <FilterChip label={`Lieu : ${city}`} onClose={() => setCity("")} />}
        </View>
      </View>

      <View style={{ gap: SPACING.md, marginTop: SPACING.md }}>
        {filtered.map((a) => (
          <Card key={a.id} testID={`profile-${a.code}`}>
            <View style={[styles.row, isMobile && { flexDirection: "column", alignItems: "flex-start" }]}>
              <Avatar name={`${a.first_name} ${a.last_name}`} color={a.avatar_color} size={48} />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", gap: SPACING.sm, alignItems: "center", flexWrap: "wrap" }}>
                  <Text style={styles.name}>{a.first_name} {a.last_name}</Text>
                  <Badge label={`#${a.code}`} status="completed" />
                  {a.is_internal ? <Badge status="validated" label="INTERNE" /> : <Badge status="completed" label="EXTERNE" />}
                </View>
                <Text style={styles.job}>{a.job_primary} · {a.experience_years} ans · {a.city}</Text>
                <View style={styles.chips}>
                  {a.certifications.slice(0, 3).map((c: string, i: number) => (
                    <View key={i} style={styles.chip}>
                      <Text style={styles.chipText}>{c}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <View style={{ flexDirection: "row", gap: SPACING.sm }}>
                <Button label="Voir profil" variant="secondary" size="sm" onPress={() => toast.show("Profil ouvert", a.first_name, "info")} />
                <Button label="Contacter" variant="primary" size="sm" icon="send" onPress={() => toast.show("Contact envoyé", a.first_name, "success")} />
              </View>
            </View>
          </Card>
        ))}
      </View>
    </AppShell>
  );
}

function SearchField({ icon, placeholder, value, onChangeText }: any) {
  return (
    <View style={styles.fieldWrap}>
      <Feather name={icon} size={16} color={COLORS.textMuted} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={COLORS.textSubtle} style={styles.fieldInput} />
    </View>
  );
}

function FilterChip({ label, onClose }: any) {
  return (
    <TouchableOpacity onPress={onClose} style={styles.fchip}>
      <Text style={styles.fchipText}>{label}</Text>
      <Feather name="x" size={12} color={COLORS.blue} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  searchRow: { flexDirection: "row", gap: SPACING.sm, alignItems: "center" },
  fieldWrap: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: "#FFF" },
  fieldInput: { flex: 1, fontSize: 14, color: COLORS.text, outlineWidth: 0 as any },
  activeFilters: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: SPACING.sm },
  resultCount: { fontSize: 13, color: COLORS.textMuted, fontWeight: "600" },
  fchip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: COLORS.blueSoft, borderRadius: RADIUS.pill },
  fchipText: { fontSize: 12, fontWeight: "600", color: COLORS.blue },
  row: { flexDirection: "row", gap: SPACING.md, alignItems: "center" },
  name: { fontSize: 15, fontWeight: "800", color: COLORS.text },
  job: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
  chip: { paddingHorizontal: 8, paddingVertical: 2, backgroundColor: COLORS.greenSoft, borderRadius: RADIUS.pill },
  chipText: { fontSize: 11, color: COLORS.green, fontWeight: "600" },
});

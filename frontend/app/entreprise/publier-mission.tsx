// Publication mission - flow 5 étapes
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { AppShell } from "../../src/components/AppShell";
import { Card } from "../../src/components/Card";
import { Button } from "../../src/components/Button";
import { Badge } from "../../src/components/Badge";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { NAV_ENTREPRISE, USER_ENTREPRISE } from "../../src/navConfig";
import { useResponsive } from "../../src/useResponsive";
import { useToast } from "../../src/components/Toast";
import { api } from "../../src/api";

const STEPS = [
  { id: 1, label: "Mission", icon: "briefcase" as const },
  { id: 2, label: "Profil recherché", icon: "user-check" as const },
  { id: 3, label: "Contrat", icon: "file-text" as const },
  { id: 4, label: "Modalité", icon: "users" as const },
  { id: 5, label: "Aperçu", icon: "eye" as const },
];

export default function PublierMission() {
  const { isMobile } = useResponsive();
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<any>({
    title: "Agent de sécurité magasin",
    description: "Surveillance générale, contrôle anti-vol, accueil clients.",
    job: "Agent de sécurité",
    skills: ["Anti-vol", "Accueil"],
    languages_required: ["Français"],
    permits_required: ["Permis B"],
    certifications_required: ["Carte professionnelle", "SST"],
    experience_min: 2,
    formation_level: "CAP/BEP",
    location: "Carrefour Market Bordeaux Lac",
    city: "Bordeaux",
    region: "Nouvelle-Aquitaine",
    start_date: "01/06/2026",
    end_date: "01/06/2026",
    start_time: "08:00",
    end_time: "20:00",
    hourly_rate: 16,
    estimated_total: 192,
    contract_type: "Mission ponctuelle",
    selection_mode: "both",
    consignes: "Tenue civile, vigilance accrue caisses.",
    urgent: false,
  });
  const [publishing, setPublishing] = useState(false);

  const setField = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const publish = async () => {
    setPublishing(true);
    try {
      const r = await api.createMission(form);
      toast.show("Mission publiée 🚀", r.message, "success");
      setTimeout(() => router.push(`/entreprise/matching?missionId=${r.mission.id}` as any), 800);
    } catch (e: any) {
      toast.show("Erreur publication", e.message, "error");
    } finally {
      setPublishing(false);
    }
  };

  return (
    <AppShell
      items={NAV_ENTREPRISE}
      brand="PRO"
      user={USER_ENTREPRISE}
      title="Publier une mission"
      subtitle="Diffusez votre mission à des agents qualifiés en quelques minutes"
      rightHeader={
        <View style={{ flexDirection: "row", gap: SPACING.sm }}>
          <Button label="Dupliquer mission" icon="copy" variant="secondary" size="sm" onPress={() => toast.show("Mission dupliquée", "Brouillon créé", "info")} testID="btn-duplicate" />
          <Button label="Nouvelle" icon="plus" variant="secondary" size="sm" onPress={() => setStep(1)} testID="btn-new" />
        </View>
      }
    >
      {/* Steps indicator */}
      <Card style={{ marginBottom: SPACING.lg }}>
        <View style={[styles.stepsRow, isMobile && { flexWrap: "wrap" }]} testID="step-indicator">
          {STEPS.map((s, idx) => {
            const active = step === s.id;
            const done = step > s.id;
            return (
              <React.Fragment key={s.id}>
                <TouchableOpacity onPress={() => setStep(s.id)} style={styles.stepItem} testID={`step-${s.id}`}>
                  <View style={[styles.stepCircle, active && styles.stepCircleActive, done && styles.stepCircleDone]}>
                    {done ? <Feather name="check" size={14} color="#FFF" /> : <Text style={[styles.stepNum, active && { color: "#FFF" }]}>{s.id}</Text>}
                  </View>
                  <Text style={[styles.stepLabel, active && { color: COLORS.blue, fontWeight: "700" }]}>{s.label}</Text>
                </TouchableOpacity>
                {idx < STEPS.length - 1 && <View style={[styles.stepLine, done && { backgroundColor: COLORS.blue }]} />}
              </React.Fragment>
            );
          })}
        </View>
      </Card>

      {/* Step content */}
      <Card>
        {step === 1 && (
          <View style={{ gap: SPACING.md }}>
            <SectionTitle title="Détails de la mission" icon="briefcase" />
            <Field label="Métier *" value={form.job} onChangeText={(v) => setField("job", v)} placeholder="Ex : Agent de sécurité" />
            <Field label="Titre de la mission *" value={form.title} onChangeText={(v) => setField("title", v)} />
            <Field label="Description" value={form.description} onChangeText={(v) => setField("description", v)} multiline />
            <View style={[styles.row, isMobile && { flexDirection: "column" }]}>
              <Field label="Lieu / Adresse *" value={form.location} onChangeText={(v) => setField("location", v)} flex />
              <Field label="Ville *" value={form.city} onChangeText={(v) => setField("city", v)} flex />
            </View>
            <ToggleRow label="Mission urgente" value={form.urgent} onToggle={() => setField("urgent", !form.urgent)} />
          </View>
        )}

        {step === 2 && (
          <View style={{ gap: SPACING.md }}>
            <SectionTitle title="Profil recherché" icon="user-check" />
            <Field label="Compétences (séparées par virgules)" value={form.skills.join(", ")} onChangeText={(v) => setField("skills", v.split(",").map((s: string) => s.trim()))} />
            <View style={[styles.row, isMobile && { flexDirection: "column" }]}>
              <Field label="Expérience min (années)" value={String(form.experience_min)} onChangeText={(v) => setField("experience_min", parseInt(v) || 0)} flex />
              <Field label="Niveau formation" value={form.formation_level} onChangeText={(v) => setField("formation_level", v)} flex />
            </View>
            <Field label="Langues requises" value={form.languages_required.join(", ")} onChangeText={(v) => setField("languages_required", v.split(",").map((s: string) => s.trim()))} />
            <Field label="Permis requis" value={form.permits_required.join(", ")} onChangeText={(v) => setField("permits_required", v.split(",").map((s: string) => s.trim()))} />
            <Field label="Certifications" value={form.certifications_required.join(", ")} onChangeText={(v) => setField("certifications_required", v.split(",").map((s: string) => s.trim()))} />
          </View>
        )}

        {step === 3 && (
          <View style={{ gap: SPACING.md }}>
            <SectionTitle title="Contrat & rémunération" icon="file-text" />
            <View style={[styles.row, isMobile && { flexDirection: "column" }]}>
              <Field label="Date de début" value={form.start_date} onChangeText={(v) => setField("start_date", v)} flex />
              <Field label="Date de fin" value={form.end_date} onChangeText={(v) => setField("end_date", v)} flex />
            </View>
            <View style={[styles.row, isMobile && { flexDirection: "column" }]}>
              <Field label="Heure début" value={form.start_time} onChangeText={(v) => setField("start_time", v)} flex />
              <Field label="Heure fin" value={form.end_time} onChangeText={(v) => setField("end_time", v)} flex />
            </View>
            <View style={[styles.row, isMobile && { flexDirection: "column" }]}>
              <Field label="Taux horaire (€)" value={String(form.hourly_rate)} onChangeText={(v) => setField("hourly_rate", parseFloat(v) || 0)} flex />
              <Field label="Estimation totale (€)" value={String(form.estimated_total)} onChangeText={(v) => setField("estimated_total", parseFloat(v) || 0)} flex />
            </View>
            <Field label="Type de contrat" value={form.contract_type} onChangeText={(v) => setField("contract_type", v)} />
            <Field label="Consignes" value={form.consignes} onChangeText={(v) => setField("consignes", v)} multiline />
          </View>
        )}

        {step === 4 && (
          <View style={{ gap: SPACING.md }}>
            <SectionTitle title="Modalité de sélection" icon="users" />
            <Text style={styles.sectionDesc}>Choisissez à qui diffuser cette mission.</Text>
            {[
              { id: "internal", label: "Agents internes", desc: "Vos agents sous contrat exclusivement", icon: "shield" },
              { id: "external", label: "Agents externes", desc: "Agents externes qualifiés du réseau SECUREX", icon: "globe" },
              { id: "both", label: "Les deux", desc: "Maximiser la couverture et la rapidité de matching", icon: "users" },
            ].map((opt) => {
              const active = form.selection_mode === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  onPress={() => setField("selection_mode", opt.id)}
                  style={[styles.modeOpt, active && styles.modeOptActive]}
                  testID={`mode-${opt.id}`}
                >
                  <View style={[styles.modeIcon, active && { backgroundColor: COLORS.blue }]}>
                    <Feather name={opt.icon as any} size={18} color={active ? "#FFF" : COLORS.blue} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.modeLabel, active && { color: COLORS.blue }]}>{opt.label}</Text>
                    <Text style={styles.modeDesc}>{opt.desc}</Text>
                  </View>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {step === 5 && (
          <View style={{ gap: SPACING.md }}>
            <SectionTitle title="Aperçu avant publication" icon="eye" />
            <View style={styles.previewHead}>
              <View style={{ flex: 1 }}>
                <Text style={styles.previewTitle}>{form.title}</Text>
                <Text style={styles.previewMeta}>{form.job} • {form.city} • {form.start_date}</Text>
              </View>
              {form.urgent && <Badge status="urgent" />}
            </View>
            <View style={styles.previewGrid}>
              <PreviewCell label="Taux horaire" value={`${form.hourly_rate}€/h`} icon="dollar-sign" />
              <PreviewCell label="Estimation" value={`${form.estimated_total}€`} icon="trending-up" />
              <PreviewCell label="Horaires" value={`${form.start_time} → ${form.end_time}`} icon="clock" />
              <PreviewCell label="Diffusion" value={form.selection_mode === "both" ? "Internes + externes" : form.selection_mode === "internal" ? "Internes" : "Externes"} icon="users" />
            </View>
            <View style={styles.summaryBox}>
              <Feather name="info" size={16} color={COLORS.blue} />
              <Text style={styles.summaryText}>
                Cette mission sera diffusée immédiatement par SMS, email et notifications push aux agents qualifiés correspondants.
              </Text>
            </View>
          </View>
        )}

        {/* Nav buttons */}
        <View style={styles.navBtns}>
          {step > 1 ? (
            <Button label="Retour" icon="chevron-left" variant="secondary" onPress={() => setStep(step - 1)} testID="step-back" />
          ) : <View />}
          {step < 5 ? (
            <Button label="Continuer" iconRight="chevron-right" variant="primary" onPress={() => setStep(step + 1)} testID="step-next" />
          ) : (
            <Button label="Publier la mission" icon="send" variant="success" loading={publishing} onPress={publish} testID="publish-mission" />
          )}
        </View>
      </Card>
    </AppShell>
  );
}

function SectionTitle({ title, icon }: any) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 }}>
      <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: COLORS.blueSoft, alignItems: "center", justifyContent: "center" }}>
        <Feather name={icon} size={16} color={COLORS.blue} />
      </View>
      <Text style={{ fontSize: 16, fontWeight: "700", color: COLORS.text }}>{title}</Text>
    </View>
  );
}

function Field({ label, value, onChangeText, placeholder, multiline, flex }: any) {
  return (
    <View style={{ flex: flex ? 1 : undefined }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || label}
        placeholderTextColor={COLORS.textSubtle}
        multiline={multiline}
        style={[styles.input, multiline && { minHeight: 80, textAlignVertical: "top" }]}
      />
    </View>
  );
}

function ToggleRow({ label, value, onToggle }: any) {
  return (
    <TouchableOpacity onPress={onToggle} style={styles.toggleRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <Text style={styles.toggleHint}>Met la mission en avant chez les agents disponibles immédiatement.</Text>
      </View>
      <View style={[styles.switch, value && styles.switchOn]}>
        <View style={[styles.switchDot, value && styles.switchDotOn]} />
      </View>
    </TouchableOpacity>
  );
}

function PreviewCell({ label, value, icon }: any) {
  return (
    <View style={styles.previewCell}>
      <View style={styles.previewIcon}>
        <Feather name={icon} size={14} color={COLORS.blue} />
      </View>
      <View>
        <Text style={styles.previewLabel}>{label}</Text>
        <Text style={styles.previewValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stepsRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 4 },
  stepItem: { alignItems: "center", gap: 4 },
  stepCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: COLORS.border },
  stepCircleActive: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  stepCircleDone: { backgroundColor: COLORS.green, borderColor: COLORS.green },
  stepNum: { fontWeight: "700", color: COLORS.textMuted, fontSize: 13 },
  stepLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600" },
  stepLine: { flex: 1, height: 2, backgroundColor: COLORS.border, marginHorizontal: 4 },

  sectionDesc: { fontSize: 13, color: COLORS.textMuted, marginTop: -4, marginBottom: 4 },
  row: { flexDirection: "row", gap: SPACING.md },
  fieldLabel: { fontSize: 12, fontWeight: "600", color: COLORS.text, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.text,
    backgroundColor: "#FFFFFF",
    outlineWidth: 0 as any,
  },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: SPACING.md, paddingVertical: 8 },
  toggleHint: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  switch: { width: 44, height: 26, borderRadius: 13, backgroundColor: "#E2E8F0", padding: 2, justifyContent: "center" },
  switchOn: { backgroundColor: COLORS.blue },
  switchDot: { width: 20, height: 20, borderRadius: 10, backgroundColor: "#FFFFFF" },
  switchDotOn: { transform: [{ translateX: 18 }] },

  modeOpt: { flexDirection: "row", alignItems: "center", gap: SPACING.md, padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, backgroundColor: "#FFFFFF" },
  modeOptActive: { borderColor: COLORS.blue, backgroundColor: COLORS.blueSoft },
  modeIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.blueSoft, alignItems: "center", justifyContent: "center" },
  modeLabel: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  modeDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: COLORS.borderStrong, alignItems: "center", justifyContent: "center" },
  radioActive: { borderColor: COLORS.blue },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.blue },

  previewHead: { flexDirection: "row", alignItems: "flex-start", gap: SPACING.md },
  previewTitle: { fontSize: 18, fontWeight: "800", color: COLORS.text },
  previewMeta: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  previewGrid: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.md, marginTop: SPACING.sm },
  previewCell: { flexDirection: "row", gap: SPACING.sm, alignItems: "center", flexBasis: 200, flexGrow: 1, padding: SPACING.md, backgroundColor: COLORS.bg, borderRadius: RADIUS.md },
  previewIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.blueSoft, alignItems: "center", justifyContent: "center" },
  previewLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600" },
  previewValue: { fontSize: 14, fontWeight: "700", color: COLORS.text, marginTop: 2 },
  summaryBox: { flexDirection: "row", gap: SPACING.sm, padding: SPACING.md, backgroundColor: COLORS.blueSoft, borderRadius: RADIUS.md, alignItems: "center", marginTop: SPACING.sm },
  summaryText: { flex: 1, fontSize: 12, color: COLORS.blue, lineHeight: 18, fontWeight: "500" },

  navBtns: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg, paddingTop: SPACING.md, borderTopWidth: 1, borderTopColor: COLORS.border },
});

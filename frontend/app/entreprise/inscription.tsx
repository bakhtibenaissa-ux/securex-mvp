// Création de compte entreprise
import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS, RADIUS, SPACING, SHADOW } from "../../src/theme";
import { Logo } from "../../src/components/Logo";
import { Button } from "../../src/components/Button";
import { useToast } from "../../src/components/Toast";
import { useResponsive } from "../../src/useResponsive";

export default function InscriptionEntreprise() {
  const { isMobile } = useResponsive();
  const [accept, setAccept] = useState(false);
  const toast = useToast();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.layout, isMobile && styles.layoutMobile]}>
          {!isMobile && (
            <View style={styles.leftPanel}>
              <View style={styles.leftInner}>
                <Logo size={42} variant="light" showText />
                <View style={{ marginTop: SPACING.xxl }}>
                  <Text style={styles.leftTitle}>
                    Rejoignez{"\n"}<Text style={{ color: COLORS.blueLight }}>SÉCUREX PRO</Text>
                  </Text>
                  <Text style={styles.leftDesc}>
                    Publiez vos missions et trouvez le bon profil au bon moment, en toute sécurité.
                  </Text>
                </View>
                <View style={styles.benefitsList}>
                  <Benefit icon="users" title="Agents qualifiés" desc="Profils vérifiés CNAPS." />
                  <Benefit icon="zap" title="Diffusion instantanée" desc="Mission visible immédiatement." />
                  <Benefit icon="bar-chart-2" title="Tableau de bord" desc="Pilotage opérationnel complet." />
                </View>
              </View>
            </View>
          )}

          <View style={[styles.rightPanel, isMobile && { width: "100%" }]}>
            <View style={styles.formHeader}>
              <View style={styles.formIcon}>
                <Feather name="briefcase" size={28} color={COLORS.blue} />
              </View>
              <Text style={styles.formTitle}>Création de compte</Text>
              <Text style={styles.formSubtitle}>Profil Entreprise</Text>
            </View>

            <Section title="Identifiants">
              <Field label="Identifiant" placeholder="Votre identifiant" icon="user" />
              <Field label="Mot de passe" placeholder="Créez un mot de passe sécurisé" icon="lock" secure />
              <Field label="Confirmer le mot de passe" placeholder="Confirmez votre mot de passe" icon="lock" secure />
            </Section>

            <Section title="Informations entreprise">
              <View style={styles.row2}>
                <Field label="Civilité" placeholder="M. / Mme" icon="user" half />
                <Field label="Nom" placeholder="Votre nom" icon="user" half />
              </View>
              <Field label="Prénom" placeholder="Votre prénom" icon="user" />
              <Field label="Email professionnel" placeholder="contact@entreprise.fr" icon="mail" />
              <Field label="Téléphone" placeholder="01 23 45 67 89" icon="phone" />
            </Section>

            <TouchableOpacity
              onPress={() => setAccept(!accept)}
              style={styles.cguRow}
              testID="cgu-checkbox"
            >
              <View style={[styles.checkbox, accept && styles.checkboxOn]}>
                {accept && <Feather name="check" size={12} color="#FFF" />}
              </View>
              <Text style={styles.cguText}>
                J'accepte les <Text style={styles.cguLink}>Conditions Générales d'Utilisation</Text> et la{" "}
                <Text style={styles.cguLink}>Politique de Confidentialité</Text>.
              </Text>
            </TouchableOpacity>

            <Button
              label="Créer mon compte entreprise"
              variant="primary"
              size="lg"
              fullWidth
              icon="check"
              testID="submit-create-account-entreprise"
              onPress={() => {
                toast.show("Compte créé avec succès", "Bienvenue sur SECUREX PRO", "success");
                setTimeout(() => router.replace("/entreprise/dashboard"), 600);
              }}
            />

            <Text style={styles.alreadyText}>
              Déjà un compte ?{" "}
              <Text style={styles.cguLink} onPress={() => router.replace("/entreprise/dashboard")}>
                Se connecter
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: any) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Field({ label, placeholder, icon, half, secure }: any) {
  return (
    <View style={[styles.field, half && { flex: 1 }]}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWrap}>
        <Feather name={icon} size={16} color={COLORS.textMuted} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSubtle}
          secureTextEntry={secure}
        />
        {secure && <Feather name="eye-off" size={16} color={COLORS.textMuted} />}
      </View>
    </View>
  );
}

function Benefit({ icon, title, desc }: any) {
  return (
    <View style={styles.benefit}>
      <View style={styles.benefitIcon}>
        <Feather name={icon} size={18} color={COLORS.blueLight} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.benefitTitle}>{title}</Text>
        <Text style={styles.benefitDesc}>{desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.navy },
  scroll: { flexGrow: 1 },
  layout: { flexDirection: "row", flex: 1, minHeight: 800 },
  layoutMobile: { flexDirection: "column" },
  leftPanel: { width: 380, backgroundColor: COLORS.navy, padding: SPACING.xl, justifyContent: "center" },
  leftInner: { maxWidth: 320 },
  leftTitle: { fontSize: 36, lineHeight: 44, fontWeight: "900", color: "#FFFFFF", letterSpacing: -1.2, marginBottom: SPACING.md },
  leftDesc: { fontSize: 14, lineHeight: 22, color: "#CBD5E1", marginBottom: SPACING.xxl },
  benefitsList: { gap: SPACING.lg, marginTop: SPACING.xl },
  benefit: { flexDirection: "row", gap: SPACING.md, alignItems: "center" },
  benefitIcon: { width: 40, height: 40, borderRadius: RADIUS.md, backgroundColor: "rgba(59,130,246,0.15)", alignItems: "center", justifyContent: "center" },
  benefitTitle: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },
  benefitDesc: { color: "#94A3B8", fontSize: 12, marginTop: 2 },
  rightPanel: { flex: 1, backgroundColor: COLORS.card, padding: SPACING.xl, borderTopLeftRadius: 32, borderBottomLeftRadius: 32 },
  formHeader: { alignItems: "center", marginBottom: SPACING.xl },
  formIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.blueSoft, alignItems: "center", justifyContent: "center", marginBottom: SPACING.md },
  formTitle: { fontSize: 24, fontWeight: "800", color: COLORS.text, letterSpacing: -0.3 },
  formSubtitle: { fontSize: 14, color: COLORS.blue, fontWeight: "600", marginTop: 4 },
  section: { marginBottom: SPACING.lg },
  sectionTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text, marginBottom: SPACING.md, textTransform: "uppercase", letterSpacing: 0.5 },
  field: { marginBottom: SPACING.md },
  fieldLabel: { fontSize: 13, fontWeight: "600", color: COLORS.text, marginBottom: 6 },
  inputWrap: { flexDirection: "row", alignItems: "center", gap: 10, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: "#FFFFFF" },
  input: { flex: 1, fontSize: 14, color: COLORS.text, outlineWidth: 0 as any },
  row2: { flexDirection: "row", gap: SPACING.md },
  cguRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: SPACING.lg, marginTop: SPACING.sm },
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 1.5, borderColor: COLORS.borderStrong, alignItems: "center", justifyContent: "center" },
  checkboxOn: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  cguText: { flex: 1, fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
  cguLink: { color: COLORS.blue, fontWeight: "600", textDecorationLine: "underline" },
  alreadyText: { textAlign: "center", marginTop: SPACING.lg, color: COLORS.textMuted, fontSize: 13 },
});

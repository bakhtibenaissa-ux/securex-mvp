// Inscription agent
import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS, RADIUS, SPACING } from "../../src/theme";
import { Logo } from "../../src/components/Logo";
import { Button } from "../../src/components/Button";
import { useToast } from "../../src/components/Toast";
import { useResponsive } from "../../src/useResponsive";

export default function InscriptionAgent() {
  const { isMobile } = useResponsive();
  const toast = useToast();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.layout, isMobile && { flexDirection: "column" }]}>
          {!isMobile && (
            <View style={styles.left}>
              <Logo size={42} variant="light" showText />
              <View style={{ marginTop: SPACING.xxl }}>
                <Text style={styles.lTitle}>
                  Rejoignez{"\n"}<Text style={{ color: COLORS.blueLight }}>SECUREX</Text>{"\n"}
                  <Text style={{ color: COLORS.blueLight }}>Agent</Text>
                </Text>
                <Text style={styles.lDesc}>
                  Accédez à des missions qualifiées et développez votre activité en toute sécurité.
                </Text>
              </View>
              <View style={{ gap: SPACING.lg, marginTop: SPACING.xl }}>
                <Bullet icon="shield" title="Missions qualifiées" desc="Des opportunités vérifiées adaptées à votre profil." />
                <Bullet icon="calendar" title="Paiements sécurisés" desc="Soyez payé rapidement et en toute sécurité." />
                <Bullet icon="user" title="Gestion simplifiée" desc="Gérez vos dispos, documents et missions en quelques clics." />
              </View>
              <View style={styles.secureFooter}>
                <Feather name="lock" size={14} color="#94A3B8" />
                <Text style={styles.secureText}>Vos données sont protégées et sécurisées.</Text>
              </View>
            </View>
          )}

          <View style={styles.right}>
            <View style={styles.topRow}>
              <TouchableOpacity onPress={() => router.push("/")} testID="back-home">
                <Feather name="arrow-left" size={20} color={COLORS.textMuted} />
              </TouchableOpacity>
              <View style={{ flexDirection: "row", alignItems: "center", gap: SPACING.sm }}>
                <Text style={styles.alreadyText}>Déjà un compte ?</Text>
                <TouchableOpacity style={styles.connectBtn} onPress={() => router.replace("/agent/dashboard")} testID="login-btn">
                  <Text style={styles.connectText}>Se connecter</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.formHead}>
              <View style={styles.formIcon}><Feather name="user" size={28} color={COLORS.blue} /></View>
              <Text style={styles.formTitle}>Création de compte</Text>
              <Text style={styles.formSub}>Profil Agent</Text>
            </View>

            <Text style={styles.section}>Informations personnelles</Text>
            <View style={[styles.row2, isMobile && { flexDirection: "column" }]}>
              <Field label="Prénom" placeholder="Votre prénom" icon="user" half />
              <Field label="Nom" placeholder="Votre nom" icon="user" half />
            </View>
            <Field label="Email" placeholder="Votre adresse email" icon="mail" />
            <View>
              <Text style={styles.fieldLabel}>Numéro de téléphone</Text>
              <View style={[styles.input, { gap: 10 }]}>
                <View style={styles.flagBox}><Text>🇫🇷</Text></View>
                <Feather name="chevron-down" size={14} color={COLORS.textMuted} />
                <TextInput style={styles.inputText} placeholder="06 12 34 56 78" placeholderTextColor={COLORS.textSubtle} />
              </View>
            </View>
            <Field label="Mot de passe" placeholder="Créez un mot de passe sécurisé" icon="lock" secure />
            <Field label="Confirmer le mot de passe" placeholder="Confirmez votre mot de passe" icon="lock" secure />

            <Text style={[styles.section, { marginTop: SPACING.lg }]}>Informations professionnelles</Text>
            <View style={[styles.row2, isMobile && { flexDirection: "column" }]}>
              <Field label="Métier principal" placeholder="Sélectionnez votre métier" icon="briefcase" half />
              <Field label="Métier secondaire (optionnel)" placeholder="Sélectionnez un métier" icon="briefcase" half />
            </View>
            <Field label="Région d'intervention" placeholder="Sélectionnez votre région" icon="map-pin" />
            <Field label="Disponibilités" placeholder="Sélectionnez vos créneaux" icon="calendar" />

            <View style={styles.docsBox}>
              <Feather name="info" size={16} color={COLORS.blue} />
              <View style={{ flex: 1 }}>
                <Text style={styles.docsTitle}>Documents à fournir après la création du compte</Text>
                <Text style={styles.docsDesc}>Carte professionnelle, Attestation CNAPS, Pièce d'identité, RIB</Text>
              </View>
              <Feather name="chevron-down" size={14} color={COLORS.textMuted} />
            </View>

            <Button
              label="Créer mon compte agent"
              variant="primary"
              size="lg"
              fullWidth
              icon="user-plus"
              onPress={() => {
                toast.show("Compte créé 🎉", "Bienvenue sur SECUREX Agent", "success");
                setTimeout(() => router.replace("/agent/dashboard"), 600);
              }}
              testID="submit-create-account-agent"
            />
            <Text style={styles.cgu}>
              En créant votre compte, vous acceptez nos{" "}
              <Text style={styles.cguLink}>Conditions Générales d'Utilisation</Text> et notre{" "}
              <Text style={styles.cguLink}>Politique de Confidentialité</Text>.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, placeholder, icon, secure, half }: any) {
  return (
    <View style={{ flex: half ? 1 : undefined, marginBottom: SPACING.md }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.input}>
        <Feather name={icon} size={16} color={COLORS.textMuted} />
        <TextInput style={styles.inputText} placeholder={placeholder} placeholderTextColor={COLORS.textSubtle} secureTextEntry={secure} />
        {secure && <Feather name="eye-off" size={16} color={COLORS.textMuted} />}
      </View>
    </View>
  );
}

function Bullet({ icon, title, desc }: any) {
  return (
    <View style={{ flexDirection: "row", gap: SPACING.md, alignItems: "center" }}>
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(59,130,246,0.15)", alignItems: "center", justifyContent: "center" }}>
        <Feather name={icon} size={18} color={COLORS.blueLight} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: "#FFF", fontWeight: "700", fontSize: 14 }}>{title}</Text>
        <Text style={{ color: "#94A3B8", fontSize: 12, marginTop: 2 }}>{desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.navy },
  scroll: { flexGrow: 1 },
  layout: { flexDirection: "row", flex: 1, minHeight: 900 },
  left: { width: 380, padding: SPACING.xl, justifyContent: "center" },
  lTitle: { fontSize: 36, lineHeight: 44, fontWeight: "900", color: "#FFFFFF", letterSpacing: -1.2, marginBottom: SPACING.md },
  lDesc: { color: "#CBD5E1", fontSize: 14, lineHeight: 22 },
  secureFooter: { flexDirection: "row", gap: 8, alignItems: "center", marginTop: SPACING.xxl },
  secureText: { color: "#94A3B8", fontSize: 12 },
  right: { flex: 1, backgroundColor: COLORS.card, padding: SPACING.xl, borderTopLeftRadius: 32, borderBottomLeftRadius: 32 },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: SPACING.lg },
  alreadyText: { color: COLORS.textMuted, fontSize: 13 },
  connectBtn: { paddingVertical: 8, paddingHorizontal: 16, borderWidth: 1, borderColor: COLORS.blue, borderRadius: RADIUS.md },
  connectText: { color: COLORS.blue, fontWeight: "700", fontSize: 13 },
  formHead: { alignItems: "center", marginBottom: SPACING.lg },
  formIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.blueSoft, alignItems: "center", justifyContent: "center", marginBottom: SPACING.md },
  formTitle: { fontSize: 22, fontWeight: "800", color: COLORS.text },
  formSub: { fontSize: 14, color: COLORS.blue, fontWeight: "600", marginTop: 4 },
  section: { fontSize: 14, fontWeight: "700", color: COLORS.text, marginBottom: SPACING.md, textTransform: "uppercase", letterSpacing: 0.5 },
  row2: { flexDirection: "row", gap: SPACING.md },
  fieldLabel: { fontSize: 12, fontWeight: "600", color: COLORS.text, marginBottom: 6 },
  input: { flexDirection: "row", alignItems: "center", gap: 10, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: "#FFF" },
  inputText: { flex: 1, fontSize: 14, color: COLORS.text, outlineWidth: 0 as any },
  flagBox: { paddingHorizontal: 4 },
  docsBox: { flexDirection: "row", gap: SPACING.sm, padding: SPACING.md, backgroundColor: COLORS.blueSoft, borderRadius: RADIUS.md, alignItems: "center", marginVertical: SPACING.md },
  docsTitle: { fontSize: 12, fontWeight: "700", color: COLORS.blue },
  docsDesc: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  cgu: { textAlign: "center", marginTop: SPACING.md, color: COLORS.textMuted, fontSize: 11, lineHeight: 16 },
  cguLink: { color: COLORS.blue, fontWeight: "600", textDecorationLine: "underline" },
});

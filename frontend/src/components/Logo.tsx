import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS } from "../theme";

interface LogoProps {
  size?: number;
  variant?: "dark" | "light";
  showText?: boolean;
  tagline?: boolean;
  testID?: string;
}

// SECUREX hexagonal shield logo (Feather "shield" rendered geometrically).
export function Logo({ size = 36, variant = "light", showText = true, tagline = false, testID }: LogoProps) {
  const textColor = variant === "light" ? "#F8FAFC" : COLORS.text;
  const iconBg = variant === "light" ? "#1E3A8A" : COLORS.navy;
  return (
    <View style={styles.row} testID={testID}>
      <View style={[styles.shield, { width: size, height: size, backgroundColor: iconBg }]}>
        <Feather name="shield" size={size * 0.55} color="#F8FAFC" />
      </View>
      {showText && (
        <View>
          <Text style={[styles.text, { color: textColor, fontSize: size * 0.5 }]}>SECUREX</Text>
          {tagline && (
            <Text style={[styles.tagline, { color: textColor, fontSize: size * 0.22 }]}>
              LE BON PROFIL. AU BON MOMENT.
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  shield: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { fontWeight: "900", letterSpacing: 2 },
  tagline: { fontWeight: "600", letterSpacing: 1.2, opacity: 0.7, marginTop: 2 },
});

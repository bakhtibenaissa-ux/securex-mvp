import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS, RADIUS, STATUS_BADGES, TYPO } from "../theme";

interface BadgeProps {
  status?: string;
  label?: string;
  variant?: "default" | "outline";
  icon?: keyof typeof Feather.glyphMap;
  size?: "sm" | "md";
  testID?: string;
}

export function Badge({ status, label, icon, size = "sm", testID }: BadgeProps) {
  const def = status && STATUS_BADGES[status]
    ? STATUS_BADGES[status]
    : { bg: "#F1F5F9", color: COLORS.textMuted, label: label || status || "—" };
  const display = label || def.label;
  return (
    <View
      testID={testID}
      style={[
        styles.base,
        { backgroundColor: def.bg },
        size === "md" && { paddingVertical: 5, paddingHorizontal: 12 },
      ]}
    >
      {icon ? <Feather name={icon} size={11} color={def.color} /> : null}
      <Text style={[styles.text, { color: def.color, fontSize: size === "md" ? 12 : 11 }]}>
        {display}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: RADIUS.pill,
    alignSelf: "flex-start",
  },
  text: { fontWeight: "700", letterSpacing: 0.2 },
});

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS, RADIUS, SHADOW, SPACING, TYPO } from "../theme";
import { Card } from "./Card";

interface KPICardProps {
  label: string;
  value: string | number;
  icon: keyof typeof Feather.glyphMap;
  iconBg?: string;
  iconColor?: string;
  delta?: string;
  deltaColor?: string;
  highlighted?: boolean;
  testID?: string;
}

export function KPICard({
  label,
  value,
  icon,
  iconBg = "#DBEAFE",
  iconColor = COLORS.blue,
  delta,
  deltaColor = COLORS.green,
  highlighted,
  testID,
}: KPICardProps) {
  return (
    <Card
      padding="lg"
      testID={testID}
      style={highlighted ? styles.highlighted : undefined}
    >
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
          <Feather name={icon} size={16} color={iconColor} />
        </View>
      </View>
      <Text style={styles.value}>{value}</Text>
      {delta ? (
        <Text style={[styles.delta, { color: deltaColor }]}>{delta}</Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.5,
    marginTop: 2,
  },
  delta: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: SPACING.xs,
  },
  highlighted: {
    borderColor: COLORS.blue,
    borderWidth: 2,
  },
});

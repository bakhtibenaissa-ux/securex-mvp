import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING } from "../theme";

interface BtnProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "success" | "danger" | "dark";
  size?: "sm" | "md" | "lg";
  icon?: keyof typeof Feather.glyphMap;
  iconRight?: keyof typeof Feather.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  testID?: string;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  loading,
  disabled,
  fullWidth,
  testID,
}: BtnProps) {
  const variants = {
    primary: { bg: COLORS.blue, color: "#FFF", border: COLORS.blue },
    secondary: { bg: "#FFF", color: COLORS.blue, border: COLORS.border },
    ghost: { bg: "transparent", color: COLORS.blue, border: "transparent" },
    success: { bg: COLORS.green, color: "#FFF", border: COLORS.green },
    danger: { bg: COLORS.red, color: "#FFF", border: COLORS.red },
    dark: { bg: COLORS.navy, color: "#FFF", border: COLORS.navy },
  };
  const sizes = {
    sm: { padV: 8, padH: 14, font: 13, iconSize: 14 },
    md: { padV: 12, padH: 20, font: 14, iconSize: 16 },
    lg: { padV: 16, padH: 28, font: 16, iconSize: 18 },
  };
  const v = variants[variant];
  const s = sizes[size];

  return (
    <TouchableOpacity
      testID={testID}
      disabled={disabled || loading}
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.base,
        {
          backgroundColor: v.bg,
          borderColor: v.border,
          paddingVertical: s.padV,
          paddingHorizontal: s.padH,
          opacity: disabled ? 0.5 : 1,
          width: fullWidth ? "100%" : undefined,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.color} size="small" />
      ) : (
        <View style={styles.content}>
          {icon ? <Feather name={icon} size={s.iconSize} color={v.color} /> : null}
          <Text style={[styles.label, { color: v.color, fontSize: s.font }]}>{label}</Text>
          {iconRight ? <Feather name={iconRight} size={s.iconSize} color={v.color} /> : null}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: { flexDirection: "row", alignItems: "center", gap: SPACING.sm },
  label: { fontWeight: "700", letterSpacing: 0.2 },
});

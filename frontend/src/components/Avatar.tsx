import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, RADIUS } from "../theme";

interface AvatarProps {
  name: string;
  size?: number;
  color?: string;
  testID?: string;
}

export function Avatar({ name, size = 40, color, testID }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const bg = color || COLORS.blue;
  return (
    <View
      testID={testID}
      style={[
        styles.base,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: "center", justifyContent: "center" },
  text: { color: "#FFFFFF", fontWeight: "700", letterSpacing: 0.5 },
});

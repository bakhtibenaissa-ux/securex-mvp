import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { COLORS, RADIUS, SHADOW, SPACING } from "../theme";

interface CardProps {
  children: React.ReactNode;
  padding?: keyof typeof SPACING | 0;
  style?: ViewStyle | ViewStyle[];
  testID?: string;
}

export function Card({ children, padding = "lg", style, testID }: CardProps) {
  const padValue = padding === 0 ? 0 : SPACING[padding];
  return (
    <View
      testID={testID}
      style={[styles.card, { padding: padValue }, style as any]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW.sm,
  },
});

// Shared screen shell: sidebar + content area with header
import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Sidebar, NavItem } from "./Sidebar";
import { COLORS, SPACING } from "../theme";
import { useResponsive } from "../useResponsive";

interface AppShellProps {
  items: NavItem[];
  brand: string;
  user: { name: string; role: string };
  title: string;
  subtitle?: string;
  rightHeader?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({
  items,
  brand,
  user,
  title,
  subtitle,
  rightHeader,
  children,
}: AppShellProps) {
  const { isMobile } = useResponsive();
  return (
    <SafeAreaView style={styles.root} edges={isMobile ? ["top"] : []}>
      <View style={styles.layout}>
        <Sidebar items={items} brand={brand} user={user} />
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentInner}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.header, isMobile && styles.headerMobile]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{title}</Text>
              {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            </View>
            {rightHeader ? <View>{rightHeader}</View> : null}
          </View>
          {children}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  layout: { flex: 1, flexDirection: "row" },
  content: { flex: 1, backgroundColor: COLORS.bg },
  contentInner: { padding: SPACING.lg, paddingBottom: 80 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  headerMobile: { flexDirection: "column", alignItems: "flex-start" },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.text, letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: COLORS.textMuted, marginTop: 2 },
});

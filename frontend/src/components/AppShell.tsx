// Shared screen shell: sidebar (desktop) OR topBar (mobile) + content
import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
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
  const { isMobile, mounted } = useResponsive();
  if (!mounted) {
    return <View style={styles.root} />;
  }

  if (isMobile) {
    return (
      <View style={styles.rootMobile}>
        <View style={styles.topBarSlot}>
          <Sidebar items={items} brand={brand} user={user} />
        </View>
        <ScrollView
          style={styles.scrollMobile}
          contentContainerStyle={styles.contentInner}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerMobile}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            {rightHeader ? <View style={{ marginTop: SPACING.sm }}>{rightHeader}</View> : null}
          </View>
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.rootDesktop}>
      <Sidebar items={items} brand={brand} user={user} />
      <ScrollView
        style={{ flex: 1, backgroundColor: COLORS.bg }}
        contentContainerStyle={styles.contentInner}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
          {rightHeader ? <View>{rightHeader}</View> : null}
        </View>
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  rootDesktop: { flex: 1, flexDirection: "row", backgroundColor: COLORS.bg },
  rootMobile: { flex: 1, backgroundColor: COLORS.bg, position: "relative" },
  topBarSlot: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  scrollMobile: { flex: 1, backgroundColor: COLORS.bg, marginTop: 56 },
  contentInner: { padding: SPACING.lg, paddingBottom: 80 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  headerMobile: { marginBottom: SPACING.lg },
  title: { fontSize: 22, fontWeight: "800", color: COLORS.text, letterSpacing: -0.5 },
  subtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
});

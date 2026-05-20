import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Pressable,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import { COLORS, RADIUS, SPACING } from "../theme";
import { Logo } from "./Logo";
import { Avatar } from "./Avatar";
import { useResponsive } from "../useResponsive";

export interface NavItem {
  label: string;
  icon: keyof typeof Feather.glyphMap;
  href: string;
  badge?: number;
  badgeColor?: string;
}

interface SidebarProps {
  items: NavItem[];
  brand: string; // "PRO" | "AGENT" | "ADMIN"
  user: { name: string; role: string };
  testID?: string;
}

export function Sidebar({ items, brand, user, testID }: SidebarProps) {
  const { isMobile } = useResponsive();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (isMobile) {
    return (
      <View style={{ alignSelf: "stretch", width: "100%" }}>
        <View style={styles.topBar} testID={testID}>
          <TouchableOpacity
            onPress={() => setOpen(true)}
            style={styles.menuBtn}
            testID="open-sidebar-btn"
          >
            <Feather name="menu" size={22} color={COLORS.text} />
          </TouchableOpacity>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Logo size={28} variant="dark" showText />
            <Text style={styles.brandTag}>{brand}</Text>
          </View>
          <TouchableOpacity onPress={() => router.push("/")} testID="back-home-btn">
            <Feather name="grid" size={20} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>
        <Modal visible={open} animationType="slide" transparent onRequestClose={() => setOpen(false)}>
          <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
            <Pressable style={styles.drawer} onPress={(e) => e.stopPropagation()}>
              <SidebarContent
                items={items}
                brand={brand}
                user={user}
                onNavigate={() => setOpen(false)}
                currentPath={pathname}
              />
            </Pressable>
          </Pressable>
        </Modal>
      </View>
    );
  }

  return (
    <View style={styles.sidebar} testID={testID}>
      <SidebarContent items={items} brand={brand} user={user} currentPath={pathname} />
    </View>
  );
}

function SidebarContent({
  items,
  brand,
  user,
  onNavigate,
  currentPath,
}: {
  items: NavItem[];
  brand: string;
  user: { name: string; role: string };
  onNavigate?: () => void;
  currentPath: string;
}) {
  const navigate = (href: string) => {
    onNavigate?.();
    router.push(href as any);
  };

  return (
    <View style={styles.sidebarInner}>
      <View style={styles.sidebarHeader}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Logo size={32} variant="light" showText={false} />
          <View>
            <Text style={styles.brandText}>SÉCUREX</Text>
            <Text style={styles.brandSub}>{brand}</Text>
          </View>
        </View>
        <View style={styles.brandBadge}>
          <Feather name="lock" size={10} color={COLORS.textLight} />
          <Text style={styles.brandBadgeText}>{brand}</Text>
        </View>
      </View>

      <ScrollView style={styles.navList} showsVerticalScrollIndicator={false}>
        {items.map((item, idx) => {
          const active = currentPath === item.href || currentPath.startsWith(item.href + "/");
          return (
            <TouchableOpacity
              key={idx}
              onPress={() => navigate(item.href)}
              style={[styles.navItem, active && styles.navItemActive]}
              testID={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Feather name={item.icon} size={18} color={active ? "#FFF" : "#CBD5E1"} />
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                {item.label}
              </Text>
              {item.badge ? (
                <View
                  style={[
                    styles.navBadge,
                    { backgroundColor: item.badgeColor || COLORS.red },
                  ]}
                >
                  <Text style={styles.navBadgeText}>{item.badge}</Text>
                </View>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <TouchableOpacity
        onPress={() => router.push("/")}
        style={styles.userBox}
        testID="user-box-switch-role"
      >
        <Avatar name={user.name} size={36} color={COLORS.blueLight} />
        <View style={{ flex: 1 }}>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userRole}>{user.role}</Text>
        </View>
        <Feather name="chevron-right" size={18} color="#94A3B8" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  // Mobile top bar
  topBar: {
    height: 56,
    width: "100%",
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuBtn: { padding: SPACING.xs },
  brandTag: {
    color: COLORS.blue,
    fontWeight: "700",
    fontSize: 11,
    letterSpacing: 1.5,
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  drawer: {
    width: 260,
    height: "100%",
    backgroundColor: COLORS.sidebar,
  },
  // Desktop sidebar
  sidebar: {
    width: 240,
    backgroundColor: COLORS.sidebar,
    flexShrink: 0,
  },
  sidebarInner: { flex: 1, paddingVertical: SPACING.lg },
  sidebarHeader: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    alignItems: "flex-start",
    gap: SPACING.md,
  },
  brandText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
    letterSpacing: 1.5,
  },
  brandSub: {
    color: COLORS.blueLight,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginTop: 2,
  },
  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  brandBadgeText: {
    color: COLORS.textLight,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  navList: { flex: 1, paddingHorizontal: SPACING.sm, marginTop: SPACING.sm },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    marginBottom: 2,
  },
  navItemActive: { backgroundColor: COLORS.blue },
  navLabel: { color: "#CBD5E1", fontSize: 14, fontWeight: "500", flex: 1 },
  navLabelActive: { color: "#FFFFFF", fontWeight: "700" },
  navBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  navBadgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" },
  userBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.06)",
    marginHorizontal: SPACING.sm,
  },
  userName: { color: "#FFFFFF", fontSize: 13, fontWeight: "700" },
  userRole: { color: "#94A3B8", fontSize: 11, marginTop: 2 },
});

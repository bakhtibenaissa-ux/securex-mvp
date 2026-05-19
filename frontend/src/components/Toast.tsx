// Minimal toast manager (singleton-based notification system, no portal complexity)
import React, { createContext, useCallback, useContext, useState } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS, RADIUS, SHADOW, SPACING } from "../theme";

type ToastKind = "success" | "info" | "warning" | "error";
interface Toast {
  id: string;
  title: string;
  message?: string;
  kind: ToastKind;
}

interface Ctx {
  show: (title: string, message?: string, kind?: ToastKind) => void;
}

const ToastContext = createContext<Ctx | null>(null);
export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { show: () => {} } as Ctx;
  }
  return ctx;
};

const KIND_CONFIG: Record<ToastKind, { color: string; bg: string; icon: keyof typeof Feather.glyphMap }> = {
  success: { color: COLORS.green, bg: COLORS.greenSoft, icon: "check-circle" },
  info: { color: COLORS.blue, bg: COLORS.blueSoft, icon: "info" },
  warning: { color: "#B45309", bg: COLORS.amberSoft, icon: "alert-triangle" },
  error: { color: COLORS.red, bg: COLORS.redSoft, icon: "x-circle" },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((title: string, message?: string, kind: ToastKind = "success") => {
    const id = Math.random().toString(36);
    setToasts((cur) => [...cur, { id, title, message, kind }]);
    setTimeout(() => {
      setToasts((cur) => cur.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <View pointerEvents="none" style={styles.container}>
        {toasts.map((t) => {
          const cfg = KIND_CONFIG[t.kind];
          return (
            <View key={t.id} style={[styles.toast, { borderLeftColor: cfg.color }]} testID={`toast-${t.kind}`}>
              <View style={[styles.iconBox, { backgroundColor: cfg.bg }]}>
                <Feather name={cfg.icon} size={18} color={cfg.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{t.title}</Text>
                {t.message ? <Text style={styles.message}>{t.message}</Text> : null}
              </View>
            </View>
          );
        })}
      </View>
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 20,
    right: 20,
    gap: SPACING.sm,
    zIndex: 9999,
    maxWidth: 380,
  },
  toast: {
    flexDirection: "row",
    gap: SPACING.sm,
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: RADIUS.lg,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 4,
    minWidth: 280,
    ...SHADOW.md,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  message: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
});

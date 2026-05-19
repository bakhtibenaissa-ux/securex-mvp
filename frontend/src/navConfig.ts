// Navigation configuration per role
import type { NavItem } from "./components/Sidebar";

export const NAV_ENTREPRISE: NavItem[] = [
  { label: "Accueil", icon: "home", href: "/entreprise/accueil" },
  { label: "Tableau de bord", icon: "grid", href: "/entreprise/dashboard" },
  { label: "Publier mission", icon: "edit-3", href: "/entreprise/publier-mission" },
  { label: "Rechercher agent", icon: "search", href: "/entreprise/recherche" },
  { label: "Matching", icon: "users", href: "/entreprise/matching" },
];

export const NAV_AGENT: NavItem[] = [
  { label: "Tableau de bord", icon: "grid", href: "/agent/dashboard" },
  { label: "Mes missions", icon: "briefcase", href: "/agent/missions", badge: 3, badgeColor: "#3B82F6" },
  { label: "Notifications", icon: "bell", href: "/agent/notifications", badge: 4 },
];

export const NAV_ADMIN: NavItem[] = [
  { label: "Dashboard", icon: "grid", href: "/admin/dashboard" },
  { label: "Validations", icon: "check-circle", href: "/admin/validations", badge: 12, badgeColor: "#3B82F6" },
  { label: "Signalements", icon: "flag", href: "/admin/signalements", badge: 8 },
  { label: "Urgences & Système", icon: "alert-triangle", href: "/admin/urgences", badge: 3 },
];

export const USER_ENTREPRISE = { name: "Marc Durand", role: "Protecta Sécurité" };
export const USER_AGENT = { name: "Karim Benali", role: "Agent de sécurité" };
export const USER_ADMIN = { name: "Lucas Dupont", role: "Super Admin" };

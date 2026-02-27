import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  { label: "nav_dashboard", href: "/", icon: "layout-dashboard", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { label: "nav_create_trip", href: "/create-trip", icon: "map-pin", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { label: "nav_matches", href: "/matches", icon: "users", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { label: "nav_room", href: "/room", icon: "message-circle", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { label: "nav_itinerary", href: "/itinerary", icon: "calendar-check", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { label: "nav_agent", href: "/agent-demo", icon: "bot", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
];

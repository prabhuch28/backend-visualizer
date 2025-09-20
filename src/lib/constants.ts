import type { LucideIcon } from "lucide-react";
import { BotMessageSquare, Code, Compass, Home, LayoutDashboard, Library, Lightbulb, PlayCircle, Waypoints, Wand2, ListTodo } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_LINKS: NavLink[] = [
    { href: "/", label: "Home", icon: Home },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/todos", label: "Todos", icon: ListTodo },
    { href: "/tutorials", label: "Tutorials", icon: PlayCircle },
    { href: "/playground", label: "Playground", icon: Code },
    { href: "/concept-simplifier", label: "Simplifier", icon: BotMessageSquare },
    { href: "/code-visualizer", label: "Code Story", icon: Wand2 },
    { href: "/api-visualizer", label: "API Visualizer", icon: Waypoints },
    { href: "/docs", label: "Docs", icon: Library },
];

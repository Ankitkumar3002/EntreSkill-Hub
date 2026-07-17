export const C = {
  paper: "#F3ECDC",
  paperDeep: "#EAE1CC",
  ink: "#2B2419",
  inkSoft: "#5B5140",
  rule: "#D8CBA8",
  mustard: "#C1892E",
  mustardDeep: "#9C6B1E",
  teal: "#1F5C54",
  tealDeep: "#153F39",
  brick: "#A8452F",
  card: "#FBF8F0",
  white: "#FFFDF8",
};

export const F = {
  display: "'Zilla Slab', serif",
  body: "'Inter', sans-serif",
  mono: "'IBM Plex Mono', monospace",
};

// icon lookup by skill/idea id, since icon components can't be serialized
// over the API — the backend sends plain data, the frontend maps to icons.
import { Scissors, ChefHat, Palette, Laptop, Wrench, GraduationCap, Camera, Sparkles, Hammer, Users } from "lucide-react";

export const SKILL_ICONS = {
  tailoring: Scissors,
  cooking: ChefHat,
  handicraft: Palette,
  digital: Laptop,
  repair: Wrench,
  teaching: GraduationCap,
  photography: Camera,
  beauty: Sparkles,
  carpentry: Hammer,
  events: Users,
};

export const IDEA_ICONS = {
  boutique: Scissors,
  tiffin: ChefHat,
  "handicraft-store": Palette,
  "digital-marketing": Laptop,
  repair: Wrench,
  tutoring: GraduationCap,
  photography: Camera,
  beauty: Sparkles,
};

export function ytUrl(q) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
}

export function checklistItems(idea) {
  const items = [];
  idea.roadmap.validation.forEach((t, i) => items.push({ key: `validation-${i}`, section: "Idea validation", text: t }));
  idea.roadmap.skillsTools.forEach((t, i) => items.push({ key: `skills-${i}`, section: "Skills & tools", text: t }));
  idea.roadmap.legal.forEach((t, i) => items.push({ key: `legal-${i}`, section: "Legal & registration", text: t }));
  idea.roadmap.marketing.forEach((t, i) => items.push({ key: `marketing-${i}`, section: "Marketing basics", text: t }));
  return items;
}

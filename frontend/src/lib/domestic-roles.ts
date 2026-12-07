import type { DomesticRole } from "./domestic-types";
import { rolesA } from "./domestic-roles-a";
import { rolesB } from "./domestic-roles-b";

export const domesticRoles: DomesticRole[] = [...rolesA, ...rolesB];

export const domesticCategories = [
  "Household Management",
  "Culinary & Service",
  "Childcare & Education",
  "Estate, Security & Logistics",
  "Care & Support",
] as const;

export function getDomesticRole(slug: string) {
  return domesticRoles.find((r) => r.slug === slug);
}

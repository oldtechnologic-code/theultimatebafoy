import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function formatSlug(brand: string, model: string): string {
  return `${slugify(brand)}-${slugify(model)}`;
}

/** Slug SEO d'un véhicule (client-safe, ne dépend pas de la base). */
export function vehicleSlug(v: { brand: string; model: string }): string {
  return formatSlug(v.brand, v.model);
}

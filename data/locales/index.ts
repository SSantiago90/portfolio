import { en } from "./en";
import { es } from "./es";

export type Locale = "en" | "es";
export const dictionaries = { en, es };
export type Section = "home" | "projects" | "experience" | "skills" | "instructor";
export const developerSections = ["home", "projects", "experience", "skills"] as const;

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "es";
}

export function routeFor(section: Section, locale?: Locale) {
  if (section === "instructor") return locale === "es" ? "/es/profesor" : "/en/instructor";
  const prefix = locale ? `/${locale}` : "";
  return section === "home" ? prefix || "/" : `${prefix}/${section}`;
}

export function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function readRoute(path: string) {
  const [, first, second] = normalizePath(path).split("/");
  const locale = isLocale(first) ? first : undefined;
  const slug = locale ? second : first;
  const section: Section =
    slug === "instructor" || slug === "profesor" ? "instructor" :
    slug === "projects" || slug === "experience" || slug === "skills" ? slug : "home";
  return { locale, section };
}


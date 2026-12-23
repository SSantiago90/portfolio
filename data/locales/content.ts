import experience from "@/data/exp";
import projects from "@/data/projects";
import skills from "@/data/skills";
import { teaching, education, certifications } from "./en.experience";
import { courses } from "./en.courses";
import type { Locale } from "./index";

const enContent = { experience, projects, skills, education, certifications, teaching, courses };
// Phase 2: replace the fallback with translated section data.
const esContent: typeof enContent = enContent;

export function contentFor(locale: Locale) {
  return locale === "es" ? esContent : enContent;
}


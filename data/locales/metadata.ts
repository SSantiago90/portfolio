import type { Metadata } from "next";
import { dictionaries, routeFor, type Locale, type Section } from "./index";

export function metadataFor(section: Section, locale?: Locale): Metadata {
  const copy = dictionaries[locale ?? "en"];
  const translated = copy.language === "es";
  const canonical = routeFor(section, translated ? locale : undefined);
  const page = section === "instructor" ? copy.instructor : copy.developer;
  const title = section === "home" || section === "instructor"
    ? page.title : `${copy.nav[section]} | ${copy.name}`;
  const description = section === "home" || section === "instructor"
    ? page.description : copy.sections[section];
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: copy.name, type: "website", locale: translated ? "es_AR" : "en_US" },
  };
}


import { notFound } from "next/navigation";
import { ExperienceSection, ProjectsSection, SkillsSection } from "@/components/developer-sections";
import InstructorLanding from "@/components/instructor-landing";
import { dictionaries, isLocale, routeFor } from "@/data/locales";
import { metadataFor } from "@/data/locales/metadata";

const sections = ["projects", "experience", "skills"] as const;
type Props = { params: Promise<{ locale: string; section: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(dictionaries).filter(isLocale).flatMap((locale) =>
    [...sections, routeFor("instructor", locale).split("/")[2]]
      .map((section) => ({ locale, section }))
  );
}

async function resolvePage(params: Props["params"]) {
  const { locale, section } = await params;
  if (!isLocale(locale)) notFound();
  if (routeFor("instructor", locale) === `/${locale}/${section}`) {
    return { locale, section: "instructor" as const };
  }
  const developerSection = sections.find((entry) => entry === section);
  if (!developerSection) notFound();
  return { locale, section: developerSection };
}

export async function generateMetadata({ params }: Props) {
  const { locale, section } = await resolvePage(params);
  return metadataFor(section, locale);
}

export default async function LocalizedSection({ params }: Props) {
  const { locale, section } = await resolvePage(params);
  switch (section) {
    case "instructor": return <InstructorLanding locale={locale} />;
    case "projects": return <ProjectsSection locale={locale} />;
    case "experience": return <ExperienceSection locale={locale} />;
    case "skills": return <SkillsSection locale={locale} />;
  }
}


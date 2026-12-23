import ExperienceDetail from "@/components/Experience-detail";
import ProjectList from "@/components/projects/project-list";
import SkillDetail from "@/components/skills/SkillDetail";
import Divider from "@/components/ui/divider";
import SectionTitle from "@/components/ui/section-title";
import { dictionaries, type Locale } from "@/data/locales";
import { contentFor } from "@/data/locales/content";

export function ExperienceSection({ locale = "en" }: { locale?: Locale }) {
  const copy = dictionaries[locale];
  const { experience, education, certifications } = contentFor(locale);
  return (
    <div>
      <SectionTitle>{copy.nav.experience}</SectionTitle>
      <ul className="list-none m-0 p-0">
        {experience.map((item, index) => (
          <div key={item.title}>
            <ExperienceDetail item={item} order={index} />
            {experience.length - 1 !== index && (
              <Divider
                className="mb-4"
                animated
                style={{ animationDelay: `${(index + 1) * 600}ms` }}
              />
            )}
          </div>
        ))}
      </ul>
      {[
        { title: copy.credentials.education, entries: education },
        { title: copy.credentials.certifications, entries: certifications },
      ].map(({ title, entries }) => (
        <section key={title}>
          <Divider className="mb-4" animated />
          <SectionTitle as="h2">{title}</SectionTitle>
          <ul className="list-none m-0 p-0">
            {entries.map((item) => (
              <li key={item.title} className="mb-8 animate-fade-in">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-sm font-semibold font-secondary opacity-40">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function ProjectsSection({ locale = "en" }: { locale?: Locale }) {
  const copy = dictionaries[locale];
  const { projects } = contentFor(locale);
  return (
    <div>
      <SectionTitle>{copy.nav.projects}</SectionTitle>
      <ProjectList projects={projects} locale={locale} />
    </div>
  );
}

export function SkillsSection({ locale = "en" }: { locale?: Locale }) {
  const copy = dictionaries[locale];
  const { skills } = contentFor(locale);
  return (
    <div>
      <SectionTitle>{copy.nav.skills}</SectionTitle>
      <ul className="list-none m-0 p-0">
        {skills.map((skill) => (
          <SkillDetail key={skill.title} {...skill} />
        ))}
      </ul>
    </div>
  );
}

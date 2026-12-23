import AboutMe from "@/components/home/about-me";
import ExperienceDetail from "@/components/Experience-detail";
import ProjectDetail from "@/components/projects/project-detail";
import Divider from "@/components/ui/divider";
import SectionTitle from "@/components/ui/section-title";
import { dictionaries, type Locale } from "@/data/locales";
import { contentFor } from "@/data/locales/content";

export default function InstructorLanding({ locale }: { locale: Locale }) {
  const { instructor: copy } = dictionaries[locale];
  const { teaching, courses } = contentFor(locale);
  return (
    <>
      <AboutMe locale={locale} instructor />
      <Divider className="my-8" animated />
      <SectionTitle as="h2">{copy.teaching}</SectionTitle>
      <p className="font-secondary mb-8">{copy.practice}</p>
      <ul className="list-none m-0 p-0">
        {Object.values(teaching).map((item, index, items) => (
          <li key={item.title}>
            <ul><ExperienceDetail item={item} order={index} /></ul>
            {index < items.length - 1 && <Divider className="mb-4" animated />}
          </li>
        ))}
      </ul>
      <SectionTitle as="h2">{copy.courses}</SectionTitle>
      <ul className="list-none m-0 p-0">
        {courses.map(({ title, format, description }, index) => (
          <li key={title}>
            <ul>
              <ProjectDetail item={{ title, type: format ?? copy.courseType, description }} order={index} locale={locale} />
            </ul>
            {index < courses.length - 1 && <Divider className="mb-6" animated />}
          </li>
        ))}
      </ul>
    </>
  );
}


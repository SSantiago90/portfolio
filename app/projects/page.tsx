import { ProjectsSection } from "@/components/developer-sections";
import { metadataFor } from "@/data/locales/metadata";

export const metadata = metadataFor("projects");

export default function Page() {
  return <ProjectsSection />;
}

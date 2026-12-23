import { usePathname } from "next/navigation";
import { developerSections, readRoute, routeFor } from "@/data/locales";

export default function useNextPageNav() {
  const { locale, section } = readRoute(usePathname());
  const currentIndex = developerSections.findIndex((entry) => entry === section);
  const nextIndex = (currentIndex + 1) % developerSections.length;
  return routeFor(developerSections[nextIndex], locale);
}

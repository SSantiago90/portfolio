"use client";

import { useState } from "react";
import { dictionaries, type Locale } from "@/data/locales";
import type { contentFor } from "@/data/locales/content";
import type { ProjectCategory } from "@/data/locales/en.projects";
import Divider from "../ui/divider";
import ProjectDetail from "./project-detail";

type Filter = "all" | ProjectCategory;

export default function ProjectList({
  projects,
  locale,
}: {
  projects: ReturnType<typeof contentFor>["projects"];
  locale: Locale;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const copy = dictionaries[locale].project;
  const categories = ["web-app", "game", "ecommerce", "automation"] as const;
  const filters: Filter[] = ["all", ...categories.filter((category) =>
    projects.some((project) => project.category === category)
  )];
  const visible = projects.filter((project) => filter === "all" || project.category === filter);

  return (
    <>
      <div role="group" aria-label={copy.filterLabel} className="mb-8 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className="rounded border border-dashed border-black/20 px-3 py-1 text-xs text-black/80 transition-colors hover:border-black/50 aria-pressed:bg-black/10 dark:border-white/20 dark:text-white/90 dark:hover:border-white/50 dark:aria-pressed:bg-white/10"
          >
            {copy.filters[option]}
          </button>
        ))}
      </div>
      <div>
        {projects.map((item) => {
          const index = visible.indexOf(item);
          return (
            <div key={item.title} hidden={index === -1}>
              <ul className="list-none m-0 p-0">
                <ProjectDetail item={item} order={Math.max(index, 0)} locale={locale} sansDescription />
              </ul>
              {index >= 0 && index < visible.length - 1 && (
                <Divider className="mb-6" animated style={{ animationDelay: `${(index + 1) * 600}ms` }} />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

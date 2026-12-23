import type { skills } from "@/data/locales/en.skills";

export default function SkillDetail({ title, subtitle, chips }: (typeof skills)[number]) {
  return (
    <li className="grid grid-cols-1 items-start gap-3 border-t border-black/10 py-5 first:border-t-0 dark:border-white/10 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
      <div>
        <h2 className="text-lg lg:text-md font-black uppercase opacity-90 tracking-widest dark:text-emerald-400 text-emerald-600 md:whitespace-nowrap">
          {title}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-black/60 dark:text-white/50">{subtitle}</p>
      </div>
      <ul className="flex flex-wrap items-center gap-2">
        {chips.map((chip) => (
          <li
            key={chip}
            className="whitespace-nowrap rounded border border-dashed border-black/20 bg-black/[0.02] px-2.5 py-1 text-xs text-black/90 transition-colors hover:border-black/40 dark:border-white/20 dark:bg-white/[0.02] dark:text-white/90 dark:hover:border-white/50 md:text-sm"
          >
            {chip}
          </li>
        ))}
      </ul>
    </li>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { dictionaries, readRoute } from "@/data/locales";

export default function HoverFooter() {
  const { locale } = readRoute(usePathname());
  const { footer } = dictionaries[locale ?? "en"];
  return (
    <div>
      <div className="relative">
        <div className="rotated-text dark:text-zinc-400 text-zinc-600 opacity-80 px-5 py-1 ">
          <h2>
            {footer.by}
            <span className="dark:text-white text-black">{footer.name}</span>
            {" | "}{footer.role}{" "}| {footer.copyright} &copy;{" "}
            {new Date().getFullYear()}| {footer.license}{" "}
            <a
              className="dark:text-white text-black"
              href="https://github.com/sansalkin/personal-website/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
            >
              {footer.mit}
            </a>
          </h2>
        </div>
      </div>
    </div>
  );
}

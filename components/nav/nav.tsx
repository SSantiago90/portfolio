"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "../theme/theme-switcher";
import { useTheme } from "next-themes";
import Link from "@/components/nav/TransitionLink";
import clsx from "clsx";
import TopShade from "./top-shade";
import BackgroundSwitcher from "../background/background-switcher";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";

import { developerSections, dictionaries, normalizePath, readRoute, routeFor } from "@/data/locales";

export default function Nav() {
  const path = normalizePath(usePathname());
  const { locale, section } = readRoute(path);
  const { nav: copy } = dictionaries[locale ?? "en"];
  const [hidden, setHidden] = useState(false);
  const [mouseOnTop, setMouseOnTop] = useState(false);
  const { theme } = useTheme();

  const links = developerSections.map((entry) => ({
    path: routeFor(entry, locale),
    text: copy[entry],
  }));
  const instructor = { path: routeFor("instructor", locale), text: copy.instructor };

  const createLinkClasses = (link: { path: string; text: string }) => {
    return clsx(
      "transition-all duration-800 ease-in-out",
      "hover:border-border dark:hover:border-white rounded-base border-2 px-2 py-1 transition-colors",
      link.path === path
        ? "border-border dark:border-white"
        : "border-transparent"
    );
  };

  const navClass = clsx(
    "animate-in-from-top",
    "text-text border-border",
    "dark:border-white dark:text-white mx-auto flex w-max max-w-full flex-wrap justify-center",
    "gap-5 rounded-base p-2.5 px-5 text-sm font-base sm:text-base w450:gap-4"
  );

  useEffect(() => {
    const handleScroll = () => {
      setHidden(window.scrollY >= 20);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const top = event.clientY;
      if (top < 80) {
        setMouseOnTop(true);
      } else {
        setMouseOnTop(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <TopShade theme={theme} isHidden={!mouseOnTop} />
      <div
        className="fixed text-center top-0 z-50 w-full transition-transform duration-300 uppercase tracking-widest"
        style={{
          transform:
            hidden && !mouseOnTop ? "translateY(-30%)" : "translateY(-100%)",
        }}
      >
        <div
          className={`text-xs px-3 py-1 pt-12 backdrop:blur-sm mx-1 cursor-default inline-block`}
        >
          <Button
            variant="tab"
            className="background-black pt-20 pb-3 -translate-y-3/4 flex"
          >
            <Menu />
            {copy.menu}
          </Button>
        </div>
      </div>
      <div
        className="fixed left-0 top-5 z-50 w-full transition-transform duration-300"
        style={{
          transform:
            hidden && !mouseOnTop ? "translateY(-150%)" : "translateY(0)",
        }}
      >
        <nav className={navClass}>
          {links.map((link) => {
            return (
              <Link
                disabled={link.path === path}
                aria-current={link.path === path ? "page" : undefined}
                key={link.path}
                className={createLinkClasses(link)}
                href={link.path}
              >
                {link.text}
              </Link>
            );
          })}
          <ThemeSwitcher />
          <BackgroundSwitcher />
          <div className="flex basis-full justify-center items-center gap-5 w450:gap-4 md:basis-auto">
            <Link
              disabled={instructor.path === path}
              aria-current={instructor.path === path ? "page" : undefined}
              className={createLinkClasses(instructor)}
              href={instructor.path}
            >
              {instructor.text}
            </Link>
            <div role="group" aria-label={copy.languages} className="flex items-center">
              <Link
                href={routeFor(section, "en")}
                className={createLinkClasses({ path: routeFor(section, "en"), text: copy.en })}
                aria-label={copy.english}
                aria-current={locale !== "es" ? "page" : undefined}
                disabled={locale === "en"}
              >
                {copy.en}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={routeFor(section, "es")}
                className={createLinkClasses({ path: routeFor(section, "es"), text: copy.es })}
                aria-label={dictionaries.es.language === "es" ? copy.spanish : copy.spanishPreview}
                aria-current={locale === "es" ? "page" : undefined}
                disabled={locale === "es"}
              >
                {copy.es}
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

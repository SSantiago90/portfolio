"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { normalizePath } from "@/data/locales";

const TransitionContext = createContext<((href: string) => void) | null>(null);
const exitClass = "page-transition-exit";
const enterClass = "page-transition-enter";

type Navigation = {
  from: string;
  main: HTMLElement;
  phase: "exit" | "routing" | "enter";
};

function play(main: HTMLElement, className: string, name: string) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  main.classList.add(className);
  // Only await the main element's own CSS animation, including cancellation.
  return main.getAnimations().find((animation) =>
    "animationName" in animation && animation.animationName === name
  )?.finished.catch(() => {});
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = normalizePath(usePathname());
  const router = useRouter();
  const navigation = useRef<Navigation | null>(null);
  const [pending, startTransition] = useTransition();

  function finish(job: Navigation) {
    if (navigation.current !== job) return;
    job.main.classList.remove(exitClass, enterClass);
    navigation.current = null;
  }

  useLayoutEffect(() => {
    const job = navigation.current;
    if (!job || job.from === pathname || job.phase === "enter") return;
    if (job.phase === "exit") {
      // Browser history or another navigation won during the exit animation.
      finish(job);
      return;
    }

    job.phase = "enter";
    job.main.classList.remove(exitClass);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const entering = play(job.main, enterClass, "page-in");
    if (entering) void entering.then(() => finish(job));
    else finish(job);
  }, [pathname]);

  useEffect(() => {
    const job = navigation.current;
    if (!pending && job?.phase === "routing") finish(job);
  }, [pending]);

  async function navigate(href: string) {
    if (navigation.current || normalizePath(href) === pathname) return;
    const main = document.getElementById("content");
    if (!main) {
      router.push(href);
      return;
    }

    const job: Navigation = { from: pathname, main, phase: "exit" };
    navigation.current = job;
    await play(main, exitClass, "page-out");
    if (navigation.current !== job) return;

    job.phase = "routing";
    startTransition(() => router.push(href, { scroll: false }));
  }

  return <TransitionContext.Provider value={navigate}>{children}</TransitionContext.Provider>;
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

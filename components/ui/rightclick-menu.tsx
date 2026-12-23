"use client";

import {
  Moon,
  Sun,
  Lightbulb,
  LightbulbOff,
  FileType,
  FileText,
} from "lucide-react";
import { useUiContext } from "@/storage/UIcontext/UIcontext";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import useKeyPress from "@/hooks/useKeyPress";
import { usePathname, useRouter } from "next/navigation";
import { dictionaries, readRoute } from "@/data/locales";
import { useTheme } from "next-themes";

export default function RightclickMenu({
  children,
}: {
  children: React.ReactNode;
}) {
  const { toggleBgEffects, bgEffectsOn } = useUiContext();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const { locale } = readRoute(usePathname());
  const { context: copy, contact } = dictionaries[locale ?? "en"];

  useKeyPress(() => {
    toggleBgEffects();
  }, ["b"]);

  useKeyPress(() => {
    router.back();
  }, ["ArrowLeft"]);

  useKeyPress(() => {
    router.forward();
  }, ["ArrowRight"]);

  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-64">
        <ContextMenuLabel className="text-zinc-500 hover:cursor-default">
          {copy.theme}
        </ContextMenuLabel>
        <ContextMenuCheckboxItem
          className="hover:cursor-pointer"
          checked={theme === "dark"}
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {copy.dark}
          {theme === "dark" ? (
            <Moon size={16} className="ml-2" />
          ) : (
            <Sun size={16} className="ml-2" />
          )}
          <ContextMenuShortcut>⌘ D</ContextMenuShortcut>
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem
          checked={bgEffectsOn}
          onClick={toggleBgEffects}
          className="hover:cursor-pointer"
        >
          {copy.background}
          {bgEffectsOn ? (
            <Lightbulb size={16} className="ml-2" />
          ) : (
            <LightbulbOff size={16} className="ml-2" />
          )}
          <ContextMenuShortcut>⌘ B</ContextMenuShortcut>
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel className="text-zinc-500  hover:cursor-default">
          {copy.navigation}
        </ContextMenuLabel>
        <ContextMenuItem
          className="hover:cursor-pointer"
          inset
          onClick={() => router.back()}
        >
          {copy.back}
          <ContextMenuShortcut>⌘ ←</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem
          className="hover:cursor-pointer"
          inset
          onClick={() => router.forward()}
        >
          {copy.forward}
          <ContextMenuShortcut>⌘ →</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem
          className="hover:cursor-pointer"
          onClick={() => window.location.reload()}
          inset
        >
          {copy.reload}
          <ContextMenuShortcut>⌘ R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuLabel className="text-zinc-500  hover:cursor-default">
          {copy.download}
        </ContextMenuLabel>
        <ContextMenuItem className="hover:cursor-pointer" inset>
          <a
            href={contact.pdf}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            {copy.pdf}
          </a>
          <FileText size={16} className="ml-2" />
        </ContextMenuItem>
        <ContextMenuItem className="hover:cursor-pointer" inset>
          <a
            href={contact.odt}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            {copy.odt}
          </a>
          <FileType size={16} className="ml-2" />
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

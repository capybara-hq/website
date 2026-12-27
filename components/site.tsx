"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { en } from "@/content/en";
import type { Dict, Lang } from "@/content/types";
import { zh } from "@/content/zh";

export type Theme = "system" | "light" | "dark";

const DICTS: Record<Lang, Dict> = { zh, en };

interface Site {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const SiteContext = createContext<Site | null>(null);

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Applies a theme to `<html>`: no `data-theme` means follow the system. */
function applyTheme(theme: Theme) {
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  // Restore an explicit choice or detect the browser language after the static HTML hydrates.
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("system");

  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    setThemeState(t === "light" || t === "dark" ? t : "system");
    const storedLanguage = read("lang");
    const browserLanguage = navigator.language || navigator.languages?.[0] || "";
    const detectedLanguage = /^(zh|cmn|yue)(-|$)/i.test(browserLanguage) ? "zh" : "en";
    setLangState(
      storedLanguage === "zh" || storedLanguage === "en" ? storedLanguage : detectedLanguage,
    );
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    store("lang", l);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    applyTheme(t);
    setThemeState(t);
    store("theme", t);
  }, []);

  const value = useMemo(
    () => ({ lang, t: DICTS[lang], setLang, theme, setTheme }),
    [lang, setLang, theme, setTheme],
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite outside SiteProvider");
  return site;
}

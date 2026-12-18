"use client";

import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  Globe,
  Sun,
  Moon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import InstrumentFrame from "@/components/InstrumentFrame";
import { supportedLanguages, type SupportedLanguage } from "@/lib/content";

interface HeaderProps {
  lang: string;
  content: {
    nav: {
      home?: string;
      about: string;
      services: string;
      contact: string;
    };
  };
}

type ThemeMode = "light" | "dark";
const themes: ThemeMode[] = ["dark", "light"];

function resolveLang(langProp: string | undefined, pathname: string | null): SupportedLanguage {
  if (langProp && supportedLanguages.includes(langProp as SupportedLanguage)) {
    return langProp as SupportedLanguage;
  }
  if (pathname?.startsWith("/en")) return "en";
  if (pathname?.startsWith("/ca")) return "ca";
  return "es";
}

const Header: React.FC<HeaderProps> = ({ lang: langProp, content }) => {
  const pathname = usePathname();
  const router = useRouter();

  const lang = resolveLang(langProp, pathname);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handler = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem("itc-theme") as ThemeMode | null;
    const initialTheme = stored && themes.includes(stored) ? stored : "dark";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage (client-only)
    setTheme(initialTheme);

    const root = document.documentElement;
    root.classList.remove("theme-light", "theme-dark");
    root.classList.add(`theme-${initialTheme}`);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard post-hydration mounted guard
    setMounted(true);
  }, []);

  useEffect(() => {
    const shouldReopen = sessionStorage.getItem("itc-keep-menu");
    if (shouldReopen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read from sessionStorage (client-only)
      setMobileOpen(true);
      sessionStorage.removeItem("itc-keep-menu");
    }
  }, []);

  const applyTheme = (mode: ThemeMode) => {
    const root = document.documentElement;
    root.classList.remove("theme-light", "theme-dark");
    root.classList.add(`theme-${mode}`);
  };

  const toggleTheme = useCallback(() => {
    const newTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    window.localStorage.setItem("itc-theme", newTheme);
    applyTheme(newTheme);
  }, [theme]);

  const switchToLang = useCallback(
    (nextLang: SupportedLanguage) => {
      if (nextLang === lang) return;

      if (mobileOpen) {
        sessionStorage.setItem("itc-keep-menu", "1");
      } else {
        sessionStorage.removeItem("itc-keep-menu");
      }

      const currentPath = pathname || `/${lang}`;
      const segments = currentPath.split("/");
      if (segments.length > 1 && supportedLanguages.includes(segments[1] as SupportedLanguage)) {
        segments[1] = nextLang;
      } else {
        segments.splice(1, 0, nextLang);
      }
      const newPath = segments.join("/") || `/${nextLang}`;
      router.replace(newPath, { scroll: false });
    },
    [lang, mobileOpen, pathname, router]
  );

  const cycleLang = useCallback(() => {
    const idx = supportedLanguages.indexOf(lang);
    const nextLang = supportedLanguages[(idx + 1) % supportedLanguages.length];
    switchToLang(nextLang);
  }, [lang, switchToLang]);


  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 bg-[var(--nav)] text-[var(--text)] border-b border-[var(--border)] ${
        isScrolled ? "backdrop-blur-xl" : "backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Identity + System Telemetry Status */}
        <div className="flex items-center gap-4">
          <Link
            href={`/${lang}`}
            prefetch={false}
            className="group flex items-center gap-3 text-[var(--text)] focus:outline-none"
          >
            <InstrumentFrame
              size="sm"
              radius="rounded-lg"
              className="w-9 h-9 sm:w-10 sm:h-10"
            >
              <Image
                src="/images/logo.png"
                alt="Ivan Tech Coach"
                width={40}
                height={40}
                priority
                className="w-full h-full object-contain p-1"
              />
            </InstrumentFrame>
            <div className="flex flex-col">
              <span className="font-bold text-sm md:text-base tracking-tight leading-none text-[var(--text)] group-hover:text-[var(--primary)] transition-colors">
                Ivan Tech Coach
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--text-muted)] mt-1 inline-flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"
                  aria-hidden="true"
                />
                <span>AI · SYSTEMS · SEC</span>
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-6 text-sm"
          aria-label="Main navigation"
        >
          <Link
            href={`/${lang}/about`}
            prefetch={false}
            className="text-[var(--text-soft)] hover:text-[var(--text)] transition-colors font-medium"
          >
            {content.nav.about}
          </Link>

          <Link
            href={`/${lang}/services`}
            prefetch={false}
            className="text-[var(--text-soft)] hover:text-[var(--text)] transition-colors font-medium"
          >
            {content.nav.services}
          </Link>

          <Link
            href={`/${lang}/contact`}
            prefetch={false}
            className="text-[var(--text-soft)] hover:text-[var(--text)] transition-colors font-medium"
          >
            {content.nav.contact}
          </Link>

          {/* Trilingual Segmented Switcher (ES · CA · EN) */}
          <div
            role="group"
            aria-label={
              lang === "en"
                ? "Language selector"
                : lang === "ca"
                  ? "Selector d'idioma"
                  : "Selector de idioma"
            }
            className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-mono"
          >
            <Globe size={13} className="text-[var(--text-muted)] mx-1" aria-hidden="true" />
            {supportedLanguages.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchToLang(code)}
                  aria-pressed={active}
                  aria-label={`Switch language to ${code.toUpperCase()}`}
                  className={`px-2 py-0.5 rounded uppercase transition-colors ${
                    active
                      ? "bg-[var(--card-elevated)] text-[var(--primary)] border border-[var(--border-strong)] font-semibold"
                      : "text-[var(--text-soft)] hover:text-[var(--text)]"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to Light Engineering Dossier theme"
                : "Switch to Dark Obsidian Command Center theme"
            }
            className="p-2 rounded-lg bg-[var(--card)] hover:bg-[var(--card-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text-soft)] hover:text-[var(--text)] transition-colors"
          >
            {theme === "dark" ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--text)]"
          >
            {mobileOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mounted &&
        mobileOpen &&
        createPortal(
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9998] md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <div
              className="fixed top-0 right-0 w-72 h-full bg-[var(--bg)] text-[var(--text)] border-l border-[var(--border)] p-6 flex flex-col gap-6 z-[9999]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  {"[SYS-NAV // MENU]"}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile menu"
                  className="p-1.5 rounded-md border border-[var(--border)] text-[var(--text-soft)]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-4 text-base font-medium">
                <Link
                  href={`/${lang}/about`}
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-[var(--border)] hover:text-[var(--primary)] transition-colors"
                >
                  {content.nav.about}
                </Link>

                <Link
                  href={`/${lang}/services`}
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-[var(--border)] hover:text-[var(--primary)] transition-colors"
                >
                  {content.nav.services}
                </Link>

                <Link
                  href={`/${lang}/contact`}
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-[var(--border)] hover:text-[var(--primary)] transition-colors"
                >
                  {content.nav.contact}
                </Link>
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-4 border-t border-[var(--border)]">
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm font-mono">
                  <span className="flex items-center gap-2 text-xs">
                    <Globe size={15} aria-hidden="true" />
                    {lang === "en" ? "Language" : "Idioma"}
                  </span>
                  <div className="inline-flex items-center gap-1">
                    {supportedLanguages.map((code) => {
                      const active = lang === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => switchToLang(code)}
                          aria-pressed={active}
                          className={`px-2 py-0.5 rounded text-xs uppercase transition-colors ${
                            active
                              ? "bg-[var(--card-elevated)] text-[var(--primary)] border border-[var(--border-strong)] font-semibold"
                              : "text-[var(--text-soft)] hover:text-[var(--text)]"
                          }`}
                        >
                          {code}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm font-mono"
                >
                  <span className="flex items-center gap-2">
                    {theme === "dark" ? (
                      <Sun size={16} aria-hidden="true" />
                    ) : (
                      <Moon size={16} aria-hidden="true" />
                    )}
                    {lang === "en" ? "Theme" : "Tema"}
                  </span>
                  <span className="uppercase text-[var(--text-soft)]">
                    {theme === "dark" ? "Obsidian" : "Dossier"}
                  </span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

    </header>
  );
};

export default Header;

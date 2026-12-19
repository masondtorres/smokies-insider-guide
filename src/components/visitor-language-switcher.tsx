"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { homeForLanguage, isVisitorLanguage, languageChangeEvent, languageLink, languageOfPath, languagePreferenceKey, visitorLanguages, type VisitorLanguage } from "@/lib/visitor-language";
import styles from "./visitor-language-switcher.module.css";

function subscribe(notify: () => void) {
  window.addEventListener(languageChangeEvent, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(languageChangeEvent, notify);
    window.removeEventListener("storage", notify);
  };
}
function readLanguage(): VisitorLanguage {
  try {
    const saved = localStorage.getItem(languagePreferenceKey);
    return isVisitorLanguage(saved) ? saved : "en";
  } catch { return "en"; }
}
const serverLanguage = () => "en" as const;
function remember(language: VisitorLanguage) {
  try {
    localStorage.setItem(languagePreferenceKey, language);
    window.dispatchEvent(new Event(languageChangeEvent));
  } catch { /* URLs remain usable when storage is disabled. */ }
}

export function useVisitorHome() {
  const path = usePathname();
  const saved = useSyncExternalStore(subscribe, readLanguage, serverLanguage);
  return homeForLanguage(languageOfPath(path) ?? saved);
}

const names = { en: "Language", es: "Idioma", de: "Sprache", "pt-br": "Idioma" };

export function VisitorLanguageSwitcher({ pathname }: { pathname: string }) {
  const active = languageOfPath(pathname);
  const router = useRouter();
  useEffect(() => { if (active && active !== "en") remember(active); }, [active]);
  return (
    <nav className={styles.row} aria-label={names[active ?? "en"]} lang={visitorLanguages.find(({ id }) => id === active)?.tag ?? "en"}>
      <span className={styles.label}>{names[active ?? "en"]}</span>
      <div className={styles.options}>
        {visitorLanguages.map(({ id, label, name, tag }) => (
          <Link
            key={id}
            href={homeForLanguage(id)}
            hrefLang={tag}
            lang={tag}
            aria-label={name}
            aria-current={active === id ? "page" : undefined}
            onClick={(event) => {
              if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              event.preventDefault();
              remember(id);
              if (active === id) return;
              router.push(languageLink(id, pathname, window.location.search, window.location.hash), { scroll: !window.location.hash });
            }}
          >{label}</Link>
        ))}
      </div>
    </nav>
  );
}

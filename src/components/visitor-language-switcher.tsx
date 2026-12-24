"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { isVisitorLanguage, languageChangeEvent, languageLink, languageOfPath, languagePreferenceKey, visitorLanguages, type VisitorLanguage } from "@/lib/visitor-language";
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

export function useVisitorLanguage() {
  const path = usePathname();
  const saved = useSyncExternalStore(subscribe, readLanguage, serverLanguage);
  return languageOfPath(path) ?? saved;
}

const names = { en: "Language", es: "Idioma", de: "Sprache", "pt-br": "Idioma", fr: "Langue" };

export function VisitorLanguageSwitcher({
  pathname,
  open,
  onOpenChange,
}: {
  pathname: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const active = languageOfPath(pathname);
  const current = visitorLanguages.find(({ id }) => id === active);
  const label = names[active ?? "en"];
  const panelId = useId();
  const switcherRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { if (active && active !== "en") remember(active); }, [active]);
  useEffect(() => {
    if (!open) return;
    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !switcherRef.current?.contains(event.target)) {
        onOpenChange(false);
      }
    }
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [open, onOpenChange]);

  return (
    <div className={styles.row}>
      <nav
        ref={switcherRef}
        className={styles.switcher}
        aria-label={label}
        lang={current?.tag ?? "en"}
        onBlur={(event) => {
          if (open && !event.currentTarget.contains(event.relatedTarget)) onOpenChange(false);
        }}
        onKeyDown={(event) => {
          if (!open || event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onOpenChange(false);
          buttonRef.current?.focus();
        }}
      >
        <button
          type="button"
          className={styles.toggle}
          ref={buttonRef}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onOpenChange(!open)}
        >
          {label}
          {current ? <span className={styles.code} aria-hidden="true">{current.label}</span> : null}
          <span className={styles.chevron} aria-hidden="true" />
        </button>
        <ul className={styles.options} id={panelId} hidden={!open}>
          {visitorLanguages.filter(({ id }) => id === "en" || id === "es").map(({ id, name, tag }) => (
            <li key={id}>
              <Link
                href={languageLink(id, pathname, "", "")}
                hrefLang={tag}
                lang={tag}
                aria-current={active === id ? "page" : undefined}
                onClick={(event) => {
                  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  remember(id);
                  onOpenChange(false);
                  if (active === id) {
                    buttonRef.current?.focus();
                    return;
                  }
                  window.location.assign(languageLink(id, pathname, window.location.search, window.location.hash));
                }}
              >{name}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

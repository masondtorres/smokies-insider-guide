"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useVisitorLanguage } from "./visitor-language-switcher";
import styles from "@/components/mobile-bottom-nav.module.css";

const links = [
  { label: "Today", href: "/today" },
  { label: "Eat", href: "/eat" },
  { label: "Do", href: "/do" },
  { label: "See", href: "/see" },
  { label: "Plan", href: "/start-planning" },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const locale = useVisitorLanguage();

  return (
    <div className={styles.shell}>
      <nav className={styles.nav} aria-label="Mobile primary navigation" lang="en">
        {links.map((link) => {
          const href = locale === "es" && link.href === "/today" ? "/es/today" : link.href;
          const current = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              className={`${styles.link}${current ? ` ${styles.current}` : ""}`}
              href={href}
              key={link.href}
              lang={locale === "es" && link.href === "/today" ? "es" : "en"}
              aria-current={current ? "page" : undefined}
            >
              {locale === "es" && link.href === "/today" ? "Hoy" : link.label}
            </Link>
          );
        })}
      </nav>
      <div className={styles.spacer} aria-hidden="true" />
    </div>
  );
}

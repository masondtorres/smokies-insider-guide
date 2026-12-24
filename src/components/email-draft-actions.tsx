"use client";

import { useRef, useState } from "react";
import { CONTACT_EMAIL, type EmailDraft } from "@/lib/email-draft";
import styles from "./email-draft-actions.module.css";

const labels = {
  en: {
    open: "Open email draft",
    instruction: "No email app? Open your usual email service and address a new message to",
    copy: "Copy request text",
    label: "Email subject and message",
    copied: "Request text copied. Paste it into your email and review before sending.",
    select: "Request text selected. Copy it using your device, paste it into your email, and review before sending.",
  },
  es: {
    open: "Abrir borrador de correo",
    instruction: "¿No se abre una aplicación? Abre tu servicio de correo habitual y dirige un mensaje nuevo a",
    copy: "Copiar el texto de la solicitud",
    label: "Asunto y mensaje del correo",
    copied: "Texto copiado. Pégalo en tu correo y revísalo antes de enviarlo.",
    select: "Texto seleccionado. Cópialo con tu dispositivo, pégalo en tu correo y revísalo antes de enviarlo.",
  },
} as const;

export function EmailDraftActions({ draft, lang = "en" }: { draft: EmailDraft; lang?: "en" | "es" }) {
  const textArea = useRef<HTMLTextAreaElement>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "selected">("idle");
  const t = labels[lang];

  async function copyText() {
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopyState("copied");
    } catch {
      textArea.current?.focus();
      textArea.current?.select();
      setCopyState("selected");
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.actions}>
        <a className="button button-primary" href={draft.href}>{t.open}</a>
        <button type="button" className="button button-secondary" onClick={copyText}>{t.copy}</button>
      </div>
      <p className={styles.destination}>{t.instruction} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      <label className={styles.label}>{t.label}
        <textarea ref={textArea} className={styles.text} rows={6} readOnly value={draft.text} />
      </label>
      <p role="status" className={styles.feedback}>{copyState === "copied" ? t.copied : copyState === "selected" ? t.select : ""}</p>
    </div>
  );
}

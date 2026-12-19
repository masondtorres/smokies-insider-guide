"use client";

import { useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import styles from "./insider-home.module.css";

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function NewsletterForm() {
  const isReady = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [state, setState] = useState<"ready" | "saving" | "saved" | "error">("ready");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "saving") return;
    const data = new FormData(event.currentTarget);
    setState("saving");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), website: data.get("website"), consent: true }),
      });
      const result = await response.json();
      setState(response.ok && result.ok === true ? "saved" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div>
      {state !== "saved" && (
        <form method="post" action="/api/newsletter" onSubmit={submit} className={styles.signupForm}>
          <label htmlFor="newsletter-email">Email address</label>
          <div className={styles.signupControls}>
            <input id="newsletter-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
            <button className={styles.primary} type="submit" disabled={!isReady || state === "saving"}>
              {state === "saving" ? "Joining…" : "Join the list"}
            </button>
          </div>
          <div className={styles.signupTrap} aria-hidden="true">
            <label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <small>By joining, you’re opting in to Smokies Insider emails. <Link href="/privacy">Privacy policy</Link></small>
        </form>
      )}
      <p className={styles.signupStatus} role="status">
        {state === "saved" ? "You’re on the list. The free parking guide is ready below." :
          state === "error" ? "We couldn’t confirm your signup. You can try again or open the free guide below." : ""}
      </p>
    </div>
  );
}

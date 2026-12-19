"use client";

import { useState, useSyncExternalStore } from "react";
import { getLocalSelection, localCallHref, localCallId, localCalls, localTowns, type LocalTown, type LocalWeather } from "@/data/local-calls";
import { SaveButton } from "./save-button";
import styles from "./local-call.module.css";

const eventName = "smokies-local-call-change";
const readSearch = () => window.location.search;
const defaultSearch = () => "";
function subscribe(notify: () => void) {
  window.addEventListener(eventName, notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener(eventName, notify);
    window.removeEventListener("popstate", notify);
  };
}

function ShareLocalCall({ town, weather }: { town: LocalTown; weather: LocalWeather }) {
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");

  async function share() {
    const url = new URL(localCallHref(town, weather), window.location.origin).href;
    setCopied(false);
    setManualLink("");
    if (navigator.share) {
      try {
        await navigator.share({ title: localCalls[town][weather].title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setManualLink(url);
    }
  }

  return (
    <>
      <button className={styles.share} type="button" onClick={share}>Share this outing</button>
      <span className={styles.srOnly} role="status">{copied ? "Outing link copied." : ""}</span>
      {copied && <span className={styles.shareFeedback} aria-hidden="true">Link copied.</span>}
      {manualLink && (
        <label className={styles.manualLink}>
          Copy this outing link
          <input readOnly value={manualLink} onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </>
  );
}

export function LocalCall() {
  const search = useSyncExternalStore(subscribe, readSearch, defaultSearch);
  const { town, weather } = getLocalSelection(search);
  const call = localCalls[town][weather];

  function choose(nextTown: LocalTown, nextWeather: LocalWeather) {
    const url = new URL(window.location.href);
    url.searchParams.set("town", nextTown);
    url.searchParams.set("weather", nextWeather);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(eventName));
  }

  return (
    <section id="local-picks" className={styles.outer} aria-labelledby="local-call-title">
      <div className={styles.panel}>
        <div className={styles.side}>
          <p className={styles.kicker}><span aria-hidden="true" /> The Local Call</p>
          <h2 id="local-call-title">Got three hours?</h2>
          <p className={styles.pitch}>Here’s how we’d spend them. Pick a town and tell us whether the sky’s cooperating.</p>
          <fieldset>
            <legend>Pick a town</legend>
            <div className={styles.townOptions}>
              {localTowns.map((item) => <button type="button" aria-pressed={town === item.id} key={item.id} onClick={() => choose(item.id, weather)}>{item.name}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend>What’s the weather doing?</legend>
            <div className={styles.weatherOptions}>
              <button type="button" aria-pressed={weather === "outside"} onClick={() => choose(town, "outside")}>Head outside</button>
              <button type="button" aria-pressed={weather === "rain"} onClick={() => choose(town, "rain")}>Rain plan</button>
            </div>
          </fieldset>
        </div>
        <div className={styles.result}>
          <div aria-live="polite" aria-atomic="true">
            <p className={styles.label}>{localTowns.find((item) => item.id === town)?.name} · {weather === "rain" ? "Rain plan" : "Get outside"}</p>
            <h3>{call.title}</h3>
            <p className={styles.takeaway}>{call.takeaway}</p>
          </div>
          <ol role="list" className={styles.stops}>
            {([["Park here", call.park], ["Do this", call.do], ["Get a bite", call.eat]] as const).map(([label, stop]) => (
              <li key={label}>
                <span className={styles.stopLabel}>{label}</span>
                <a href={stop.href} target="_blank" rel="noopener noreferrer">{stop.title}<svg className={styles.arrow} aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12 12 4M6 4h6v6"/></svg><span className={styles.srOnly}> (opens in a new tab)</span></a>
                <p>{stop.note}</p>
              </li>
            ))}
          </ol>
          <aside className={styles.watch}><strong>Save yourself the headache</strong><p>{call.watch}</p></aside>
          <div className={styles.actions}>
            <SaveButton id={localCallId(town, weather)} />
            <ShareLocalCall key={localCallId(town, weather)} town={town} weather={weather} />
          </div>
          <p className={styles.actionNote}>Check hours, prices and conditions before you head out.</p>
        </div>
      </div>
    </section>
  );
}

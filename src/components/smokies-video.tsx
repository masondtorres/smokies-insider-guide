"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./smokies-video.module.css";

const videoId = "FKCcvec7cFg";
const watchUrl = "https://www.youtube.com/watch?v=" + videoId;

export function SmokiesVideo({ spanish }: { spanish: boolean }) {
  const [active, setActive] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const hasOpened = useRef(false);
  useEffect(() => {
    if (active) {
      hasOpened.current = true;
      player.current?.focus();
    } else if (hasOpened.current) trigger.current?.focus();
  }, [active]);
  return <figure className={styles.feature}>
    <div className={styles.media}>
      {active ? <iframe ref={player} src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&hl=${spanish ? "es" : "en"}`}
        title={spanish ? "Video de Little River Trail, Visit Gatlinburg" : "Little River Trail video, Visit Gatlinburg"}
        referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <>
          <Image src="/images/photos/townsend-wye.webp" alt="" fill sizes="(max-width: 760px) 94vw, 50vw" />
          <button ref={trigger} className={styles.play} type="button" onClick={() => setActive(true)}>
            <span className={styles.playIcon} aria-hidden="true">▶</span>
            <span>{spanish ? "Reproducir video" : "Play video"}</span>
          </button>
          <small className={styles.photoCredit}>{spanish ? "Foto de Townsend Wye" : "Townsend Wye photo"} · David Ratledge · CC BY 4.0</small>
        </>}
    </div>
    <figcaption className={styles.caption}>
      <strong>{spanish ? "Little River Trail · Sonidos de la naturaleza" : "Little River Trail · Natural sounds"}</strong>
      <span>{spanish ? "Video de Visit Gatlinburg, julio de 2025." : "Video by Visit Gatlinburg, July 2025."} {spanish ? "No es una transmisión en vivo." : "Not a live feed."}</span>
      <span>{spanish ? "Al reproducirlo, YouTube se conecta y puede procesar datos." : "Playing connects to YouTube, which may process data."}</span>
      <div className={styles.actions}>
        <a href={watchUrl}>{spanish ? "Ver en YouTube" : "Watch on YouTube"}</a>
        {active && <button type="button" onClick={() => setActive(false)}>{spanish ? "Cerrar video" : "Close video"}</button>}
      </div>
    </figcaption>
  </figure>;
}

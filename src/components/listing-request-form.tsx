"use client";

import { useState, type FormEvent } from "react";
import { createListingContact, listingCategories, listingEmailDraft, type ListingError } from "@/lib/listing-request";
import styles from "./listing-request-form.module.css";
import type { EmailDraft } from "@/lib/email-draft";
import { EmailDraftActions } from "./email-draft-actions";

const copy = {
  en: {
    heading: "Request a verified basic listing", intro: "Tell us what visitors can actually do at your business. A request does not purchase advertising or guarantee publication.",
    business: "Business name", category: "Category", select: "Choose a category", town: "Town or area", website: "Official website or public business link",
    name: "Your name", role: "Your role at the business", email: "Reply email (not published)", desc: "What should visitors know?", photo: "Photo link and credit (optional)",
    permission: "I am authorized to represent this business and permit publication of the public business facts I submit, subject to verification. Photos require separate rights confirmation.",
    privacy: "Do not send passwords, payment information or personal identity documents. Your email is for review and follow-up, not a public listing.",
    send: "Submit listing request", sending: "Sending…", success: "Request received", successText: "The contact service confirmed receipt. This is a review request, not a published listing.",
    fallback: "Your request has not been sent", fallbackText: "Online delivery is unavailable. Open the prepared email draft or copy the request into your usual email service. Review it before sending.",
    failure: "Delivery could not be confirmed. Your details are still on the form; try again or open the email draft.",
    required: "Complete each required field.", invalidEmail: "Enter a valid reply email.", invalidWebsite: "Enter a public http:// or https:// business URL.", invalidCategory: "Choose a business category.", invalidPermission: "Confirm your authority and permission to publish verified public business facts.", invalidLength: "One or more fields are too long.",
    descPlaceholder: "For example: What guests can do, contact details, accessibility information and a source for changing details.",
    photoPlaceholder: "A link to rights-cleared images and the photographer's credit.",
  },
  es: {
    heading: "Solicita una ficha básica verificada", intro: "Cuéntanos qué pueden hacer los visitantes en tu negocio. Solicitar una ficha no te compromete a contratar publicidad ni garantiza su publicación.",
    business: "Nombre del negocio", category: "Categoría", select: "Elige una categoría", town: "Localidad o zona", website: "Sitio web oficial o enlace público del negocio",
    name: "Tu nombre", role: "Tu función en el negocio", email: "Correo de contacto (no se publica)", desc: "¿Qué deben saber los visitantes?", photo: "Enlace a fotos y crédito (opcional)",
    permission: "Tengo autorización para representar a este negocio y permitir la publicación de los datos públicos que envío, previa verificación. Las fotos requieren una confirmación de derechos por separado.",
    privacy: "No envíes contraseñas, información de pago ni documentos personales de identidad. Tu correo se utiliza para revisar la solicitud y responder, no para la ficha pública.",
    send: "Enviar solicitud de ficha", sending: "Enviando…", success: "Solicitud recibida", successText: "El servicio de contacto confirmó la recepción. Es una solicitud de revisión, no una ficha publicada.",
    fallback: "Tu solicitud aún no se ha enviado", fallbackText: "El envío en línea no está disponible. Abre el borrador de correo o copia la solicitud en tu servicio de correo habitual. Revísala antes de enviarla.",
    failure: "No se pudo confirmar el envío. Tus datos siguen en el formulario; inténtalo de nuevo o abre el borrador de correo.",
    required: "Completa todos los campos obligatorios.", invalidEmail: "Introduce un correo de contacto válido.", invalidWebsite: "Introduce un enlace público del negocio que empiece por http:// o https://.", invalidCategory: "Elige una categoría de negocio.", invalidPermission: "Confirma tu autorización y el permiso para publicar los datos públicos verificados.", invalidLength: "Uno o más campos son demasiado largos.",
    descPlaceholder: "Por ejemplo: actividades para los visitantes, datos de contacto, accesibilidad y fuentes de datos que cambian.",
    photoPlaceholder: "Enlace a imágenes con permiso de uso y crédito del fotógrafo.",
  }
} as const;

export function ListingRequestForm() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const [state, setState] = useState<"idle" | "sending" | "success" | "fallback" | "failure">("idle");
  const [invalid, setInvalid] = useState<ListingError | null>(null);
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const t = copy[lang];
  const changeLanguage = (value: "en" | "es") => setLang(value);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (state === "sending") return;
    setInvalid(null); setDraft(null); setState("idle");
    const d = new FormData(event.currentTarget);
    const get = (k: string) => String(d.get(k) || "");
    const result = createListingContact({name:get("name"),email:get("email"),businessName:get("businessName"),category:get("category"),town:get("town"),website:get("website"),role:get("role"),description:get("description"),photoCredit:get("photoCredit"),permission:d.get("permission")==="yes",hpWebsite:get("hpWebsite")});
    if (!result.ok) { setInvalid(result.error); return; }
    if (result.payload.hpWebsite) return;
    setDraft(listingEmailDraft(result.payload)); setState("sending");
    try {
      const res = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(result.payload)});
      const data = await res.json().catch(()=>({}));
      if (res.status===503 || data.code==="NOT_CONFIGURED") setState("fallback");
      else if (res.ok && data.ok===true && typeof data.id==="string" && data.id.length>0) setState("success");
      else setState("failure");
    } catch { setState("failure"); }
  }
  const errors = {required:t.required,email:t.invalidEmail,website:t.invalidWebsite,category:t.invalidCategory,permission:t.invalidPermission,length:t.invalidLength};
  return <div id="listing-request" className={styles.wrap} lang={lang}>
    <div className={styles.languages} aria-label="Form language / Idioma del formulario">
      <button type="button" lang="en" aria-pressed={lang==="en"} onClick={()=>changeLanguage("en")}>English</button>
      <button type="button" lang="es" aria-pressed={lang==="es"} onClick={()=>changeLanguage("es")}>Español</button>
    </div>
    <form className="contact-form" onSubmit={submit} noValidate>
      <h2>{t.heading}</h2><p>{t.intro}</p>
      <div aria-hidden="true" style={{position:"absolute",left:"-10000px",width:"1px",height:"1px",overflow:"hidden"}}><label>Website<input name="hpWebsite" tabIndex={-1} autoComplete="off" /></label></div>
      <fieldset disabled={state==="sending" || state==="success"} className={styles.fields}>
      <div className="contact-form-grid">
        <label>{t.business} *<input name="businessName" autoComplete="organization" required maxLength={160}/></label>
        <label>{t.category} *<select name="category" required defaultValue=""><option value="" disabled>{t.select}</option>{listingCategories.map(([en,es])=><option key={en} value={en}>{lang==="en"?en:es}</option>)}</select></label>
        <label>{t.town} *<input name="town" required maxLength={120}/></label>
        <label>{t.website} *<input name="website" type="url" required placeholder="https://" maxLength={500}/></label>
        <label>{t.name} *<input name="name" autoComplete="name" required maxLength={120}/></label>
        <label>{t.role} *<input name="role" required maxLength={120}/></label>
        <label className="contact-form-full">{t.email} *<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
        <label className="contact-form-full">{t.desc} *<textarea name="description" rows={4} required maxLength={2000} placeholder={t.descPlaceholder}/></label>
        <label className="contact-form-full">{t.photo}<textarea name="photoCredit" rows={2} maxLength={1000} placeholder={t.photoPlaceholder}/></label>
      </div>
      <label className={styles.permission}><input type="checkbox" name="permission" required value="yes"/><span>{t.permission} *</span></label>
      <p>{t.privacy}</p>
      <button type="submit" className="button button-primary" disabled={state==="sending" || state==="success"}>{state==="sending"?t.sending:t.send}</button>
      </fieldset>
      {invalid && <p className="contact-form-error" role="alert">{errors[invalid]}</p>}
      {state==="success" && <div role="status" className="contact-form-status"><h3>{t.success}</h3><p>{t.successText}</p></div>}
      {state==="fallback" && draft && <div className="contact-form-status"><div role="status"><h3>{t.fallback}</h3><p>{t.fallbackText}</p></div><EmailDraftActions draft={draft} lang={lang} /></div>}
      {state==="failure" && draft && <div className="contact-form-status"><p role="alert">{t.failure}</p><EmailDraftActions draft={draft} lang={lang} /></div>}
    </form>
  </div>;
}

export const CONTACT_EMAIL = "masondanieltorres@gmail.com";

export type EmailDraft = {
  href: string;
  text: string;
};

export function createEmailDraft(subject: string, body: string): EmailDraft {
  return {
    href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    text: `Subject: ${subject}\n\n${body}`,
  };
}

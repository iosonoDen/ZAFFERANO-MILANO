import { site } from "@/lib/site";

export function openMail(subject: string, body: string) {
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
}

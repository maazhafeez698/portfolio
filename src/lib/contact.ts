import { site } from "@/content/site";

type Contact = typeof site.contact;

export function buildContactHref({ email, client, subject, message }: Contact): string {
  const body = message.join("\n");
  if (client === "mailto") {
    return `mailto:${email}?${new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20")}`;
  }
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const contactEmailHref = buildContactHref(site.contact);

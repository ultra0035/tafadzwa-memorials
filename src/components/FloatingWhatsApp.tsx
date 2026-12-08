import { getSettings } from "../lib/products";

export function FloatingWhatsApp() {
  const s = getSettings();

  return (
    <a
      href={`https://wa.me/${s.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tafadzwa Memorial Services on WhatsApp"
      className="fixed right-4 bottom-20 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white shadow-lg transition hover:bg-whatsapp-dark md:bottom-4"
    >
      WhatsApp us
    </a>
  );
}

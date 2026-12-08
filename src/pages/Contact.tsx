import { useState } from "react";
import { getSettings } from "../lib/products";

export function Contact() {
  const s = getSettings();
  const [message, setMessage] = useState("");

  const waUrl = `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(
    message.trim() || `Hello ${s.businessName}, I would like to enquire.`
  )}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold text-granite">Contact</h1>
      <p className="mt-2 text-sm text-granite/75">
        Reach our family advisors directly on WhatsApp, phone, or email.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 text-sm">
          <div>
            <div className="font-semibold text-granite">WhatsApp & Phone</div>
            <a
              href={`https://wa.me/${s.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-plum underline"
            >
              {s.whatsappDisplay}
            </a>
          </div>
          <div>
            <div className="font-semibold text-granite">Email</div>
            <a href={`mailto:${s.email}`} className="text-plum underline">
              {s.email}
            </a>
          </div>
          <div>
            <div className="font-semibold text-granite">Address</div>
            <div className="text-granite/80">{s.address}</div>
          </div>
          <div>
            <div className="font-semibold text-granite">Facebook</div>
            <div className="text-granite/80">{s.facebookName}</div>
          </div>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-6">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-granite"
          >
            Send us a message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your question or memorial enquiry here..."
            className="mt-2 w-full rounded-xl border border-black/15 bg-cream/40 p-3 text-sm"
          />
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-whatsapp px-6 text-sm font-semibold text-white transition hover:bg-whatsapp-dark"
          >
            Send on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

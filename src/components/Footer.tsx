import { Link } from "react-router-dom";
import { getSettings } from "../lib/products";

export function Footer() {
  const s = getSettings();

  return (
    <footer className="mt-16 bg-granite py-12 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:px-6">
        <div>
          <div className="font-serif text-2xl font-semibold">{s.businessName}</div>
          <p className="mt-2 text-sm text-white/75">{s.promise}</p>
        </div>

        <div className="space-y-1.5 text-sm text-white/85">
          <div>
            WhatsApp:{" "}
            <a
              href={`https://wa.me/${s.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {s.whatsappDisplay}
            </a>
          </div>
          <div>
            Email:{" "}
            <a href={`mailto:${s.email}`} className="underline">
              {s.email}
            </a>
          </div>
          <div>Address: {s.address}</div>
          <div>Facebook: {s.facebookName}</div>
        </div>

        <div className="flex flex-col gap-2 text-sm text-white/85">
          <Link to="/catalogue" className="hover:underline">
            Catalogue
          </Link>
          <Link to="/our-work" className="hover:underline">
            Our work
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact
          </Link>
          <Link to="/legal" className="hover:underline">
            Terms and conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

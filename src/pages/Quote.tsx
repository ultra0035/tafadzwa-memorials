import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getActiveProducts, getSettings } from "../lib/products";

export function Quote() {
  const [searchParams] = useSearchParams();
  const initialCode = searchParams.get("code") ?? "";
  const products = getActiveProducts();
  const settings = getSettings();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [productCode, setProductCode] = useState(
    initialCode || products[0]?.code || ""
  );
  const [material, setMaterial] = useState("Black");
  const [cemetery, setCemetery] = useState("");
  const [notes, setNotes] = useState("");

  const selectedProduct = products.find((p) => p.code === productCode);

  const buildMessage = () =>
    [
      `Quote Request — ${settings.businessName}`,
      `Product: ${productCode}${selectedProduct ? ` (${selectedProduct.name})` : ""}`,
      `Granite colour: ${material}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      cemetery.trim() ? `Cemetery / Town: ${cemetery.trim()}` : "",
      notes.trim() ? `Inscription / Notes:\n${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
      buildMessage()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold text-granite">
        Request a Quote
      </h1>
      <p className="mt-2 text-sm text-granite/75">
        Share a few details below and our family advisor will reply with a clear
        USD quote and proof.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-2xl border border-black/10 bg-white p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="font-medium text-granite">Your name</span>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 px-3"
            />
          </label>

          <label className="block text-sm">
            <span className="font-medium text-granite">Phone / WhatsApp</span>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 px-3"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="font-medium text-granite">Memorial design</span>
            <select
              value={productCode}
              onChange={(e) => setProductCode(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 bg-white px-3"
            >
              {products.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.code} — {p.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm">
            <span className="font-medium text-granite">Granite colour</span>
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 bg-white px-3"
            >
              <option value="Black">Black</option>
              <option value="Rose">Rose</option>
              <option value="Grey">Grey</option>
            </select>
          </label>
        </div>

        <label className="block text-sm">
          <span className="font-medium text-granite">Cemetery or town</span>
          <input
            type="text"
            value={cemetery}
            onChange={(e) => setCemetery(e.target.value)}
            placeholder="e.g. Warren Hills, Harare"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/15 px-3"
          />
        </label>

        <label className="block text-sm">
          <span className="font-medium text-granite">
            Inscription or notes (optional)
          </span>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="In loving memory of..."
            className="mt-1.5 w-full rounded-xl border border-black/15 p-3"
          />
        </label>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="submit"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-whatsapp px-6 text-sm font-semibold text-white transition hover:bg-whatsapp-dark"
          >
            Send quote on WhatsApp
          </button>
          <a
            href={`mailto:${settings.email}?subject=${encodeURIComponent(
              `Quote Request: ${productCode}`
            )}&body=${encodeURIComponent(buildMessage())}`}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-plum px-6 text-sm font-semibold text-plum transition hover:bg-cream"
          >
            Send by email
          </a>
        </div>
      </form>
    </div>
  );
}

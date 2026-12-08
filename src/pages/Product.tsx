import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatPrice, getProductBySlug, getSettings } from "../lib/products";

export function Product() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const settings = getSettings();

  const [selectedMaterial, setSelectedMaterial] = useState(
    product?.materials[0] ?? "Black"
  );
  const [inscription, setInscription] = useState("");
  const [cementSlab, setCementSlab] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl font-semibold">Design not found</h1>
        <Link
          to="/catalogue"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-plum px-6 text-sm font-medium text-white"
        >
          Back to catalogue
        </Link>
      </div>
    );
  }

  const waMessage = encodeURIComponent(
    [
      `Hello ${settings.businessName}, I would like to enquire about:`,
      `Code: ${product.code} (${product.name})`,
      `Granite colour: ${selectedMaterial}`,
      cementSlab ? "Option: With cement slab" : "",
      inscription.trim() ? `Inscription:\n${inscription.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-granite/70" aria-label="Breadcrumb">
        <Link to="/catalogue" className="hover:underline">
          Catalogue
        </Link>{" "}
        / <span>{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <div className="aspect-square overflow-hidden rounded-2xl bg-granite">
            <img
              src={`/assets/${product.images[0]}`}
              alt={product.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((img) => (
                <div
                  key={img}
                  className="aspect-[4/3] overflow-hidden rounded-xl bg-granite"
                >
                  <img
                    src={`/assets/${img}`}
                    alt={`${product.name} view`}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="text-xs font-semibold tracking-wider text-plum uppercase">
            {product.code}
          </div>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-granite">
            {product.name}
          </h1>
          <div className="mt-2 text-2xl font-semibold text-granite">
            {formatPrice(product.priceUsd, settings.currency)}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-granite/80">
            {product.description}
          </p>

          <div className="mt-6">
            <div className="text-sm font-medium text-granite">Granite colour</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMaterial(m)}
                  className={`min-h-[40px] rounded-full px-4 text-sm font-medium transition ${
                    selectedMaterial === m
                      ? "bg-granite text-white"
                      : "border border-black/15 bg-white text-granite"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="inscription" className="block text-sm font-medium text-granite">
              Inscription (optional)
            </label>
            <textarea
              id="inscription"
              rows={3}
              value={inscription}
              onChange={(e) => setInscription(e.target.value)}
              placeholder="In loving memory of..."
              className="mt-2 w-full rounded-xl border border-black/15 bg-white p-3 text-sm"
            />
          </div>

          {product.cementSlabOption && (
            <label className="mt-4 flex items-center gap-2 text-sm text-granite">
              <input
                type="checkbox"
                checked={cementSlab}
                onChange={(e) => setCementSlab(e.target.checked)}
                className="h-4 w-4"
              />
              <span>Add a cement slab</span>
            </label>
          )}

          <div className="mt-6 space-y-3">
            <Link
              to={`/quote?code=${encodeURIComponent(product.code)}`}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-plum px-6 text-sm font-semibold text-white transition hover:bg-plum-dark"
            >
              Request my quote
            </Link>
            <a
              href={`https://wa.me/${settings.whatsapp}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-whatsapp px-6 text-sm font-semibold text-white transition hover:bg-whatsapp-dark"
            >
              Order on WhatsApp
            </a>
          </div>

          <div className="mt-6 rounded-xl border border-black/10 bg-white p-4 text-xs text-granite/75">
            {settings.deliveryDays != null
              ? `Typical delivery: ${settings.deliveryDays} working days.`
              : "Delivery schedule confirmed on quote."}{" "}
            A proof is sent for approval before production. Terms apply.
          </div>
        </div>
      </div>
    </div>
  );
}

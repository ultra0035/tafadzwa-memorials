import { Link } from "react-router-dom";
import { formatPrice, getSettings, type Product } from "../lib/products";

export function ProductCard({ product }: { product: Product }) {
  const settings = getSettings();
  const waText = encodeURIComponent(
    `Hello ${settings.businessName}, I would like a quote for ${product.code} (${product.name}).`
  );

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
      <Link
        to={`/catalogue/${product.slug}`}
        className="block aspect-[4/3] bg-granite text-white/60"
      >
        <img
          src={`/assets/${product.images[0]}`}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="text-xs font-semibold tracking-wider text-plum uppercase">
          {product.code}
        </div>
        <h3 className="mt-1 font-serif text-xl font-semibold text-granite">
          <Link to={`/catalogue/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <div className="text-sm text-granite/70">
          {product.materials.join(" · ")}
        </div>

        <div className="mt-3 text-lg font-semibold text-granite">
          {formatPrice(product.priceUsd, settings.currency)}
        </div>

        <div className="mt-4 pt-2">
          <Link
            to={`/catalogue/${product.slug}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-plum px-4 text-sm font-medium text-plum transition hover:bg-cream"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}

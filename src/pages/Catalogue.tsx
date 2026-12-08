import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getActiveProducts } from "../lib/products";
import { ProductCard } from "../components/ProductCard";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "single", label: "Single" },
  { id: "double", label: "Double" },
  { id: "glass-front", label: "Glass front" },
  { id: "headstone-only", label: "Headstone only" },
  { id: "children", label: "Children" },
];

const PAGE_SIZE = 6;

export function Catalogue() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") ?? "all";

  const [category, setCategory] = useState(initialCat);
  const [query, setQuery] = useState("");
  const [material, setMaterial] = useState("all");
  const [budget, setBudget] = useState("all");
  const [page, setPage] = useState(1);

  const products = getActiveProducts();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (material !== "all" && !p.materials.includes(material)) return false;
      if (budget === "under-500" && (p.priceUsd == null || p.priceUsd >= 500)) {
        return false;
      }
      if (
        budget === "500-1000" &&
        (p.priceUsd == null || p.priceUsd < 500 || p.priceUsd > 1000)
      ) {
        return false;
      }
      if (
        q &&
        !p.code.toLowerCase().includes(q) &&
        !p.name.toLowerCase().includes(q) &&
        !p.materials.some((m) => m.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [products, category, material, budget, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const selectCategory = (id: string) => {
    setCategory(id);
    setPage(1);
    if (id === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: id });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold text-granite">Catalogue</h1>
      <p className="mt-1 text-sm text-granite/75">
        Search by code or filter by material and budget.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="block">
          <span className="sr-only">Search by code, material or product</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Code, material or product"
            className="min-h-[44px] w-full rounded-xl border border-black/15 bg-white px-4 text-sm"
          />
        </label>

        <label className="block">
          <span className="sr-only">Material</span>
          <select
            value={material}
            onChange={(e) => {
              setMaterial(e.target.value);
              setPage(1);
            }}
            className="min-h-[44px] w-full rounded-xl border border-black/15 bg-white px-3 text-sm"
          >
            <option value="all">All materials</option>
            <option value="Black">Black</option>
            <option value="Rose">Rose</option>
            <option value="Grey">Grey</option>
          </select>
        </label>

        <label className="block">
          <span className="sr-only">Budget</span>
          <select
            value={budget}
            onChange={(e) => {
              setBudget(e.target.value);
              setPage(1);
            }}
            className="min-h-[44px] w-full rounded-xl border border-black/15 bg-white px-3 text-sm"
          >
            <option value="all">Any price</option>
            <option value="under-500">Under USD 500</option>
            <option value="500-1000">USD 500 – 1,000</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCategory(c.id)}
              className={`min-h-[40px] rounded-full px-4 text-sm font-medium transition ${
                active
                  ? "bg-granite text-white"
                  : "border border-black/15 bg-white text-granite hover:border-plum"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {paged.length === 0 ? (
        <p className="py-12 text-center text-granite/70">
          No memorials match your filters.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paged.map((p) => (
            <ProductCard key={p.code} product={p} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="min-h-[44px] rounded-full border border-black/15 bg-white px-4 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-3 text-sm text-granite/75">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="min-h-[44px] rounded-full border border-black/15 bg-white px-4 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

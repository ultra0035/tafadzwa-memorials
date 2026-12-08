import { Link } from "react-router-dom";
import { formatPrice, getSettings } from "../lib/products";

export function Home() {
  const s = getSettings();

  const collections = [
    { title: "Single Granite", category: "single", image: "TMS01-1.jpg" },
    { title: "Double Granite", category: "double", image: "TMS02-1.jpg" },
    { title: "Glass Front", category: "glass-front", image: "TMS03-1.jpg" },
    { title: "Headstone Only", category: "headstone-only", image: "TMS04-1.jpg" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-16">
        <div>
          <div className="text-xs font-semibold tracking-[0.18em] text-plum uppercase">
            Granite and Glass Memorials
          </div>
          <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold text-granite sm:text-5xl">
            A final resting place, worthy of the life it honours.
          </h1>
          <p className="mt-4 max-w-lg text-base text-granite/80">
            Choose a design online, personalise the inscription and receive a
            quote on WhatsApp. Delivered and installed with care.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/catalogue"
              className="inline-flex min-h-[44px] items-center rounded-full bg-plum px-6 text-sm font-medium text-white transition hover:bg-plum-dark"
            >
              Browse designs
            </Link>
            <a
              href={`https://wa.me/${s.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-full border border-plum px-6 text-sm font-medium text-plum transition hover:bg-white"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-granite">
          <img
            src="/assets/hero.jpg"
            alt="Tafadzwa Memorial Services finished granite headstone"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-black/10 bg-white py-6">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
          <div>
            <div className="font-semibold text-granite">
              {s.fromPriceUsd != null
                ? `From ${formatPrice(s.fromPriceUsd, s.currency)}`
                : "Transparent USD pricing"}
            </div>
            <div className="text-sm text-granite/70">
              Clear quotes in US dollars
            </div>
          </div>
          <div>
            <div className="font-semibold text-granite">
              {s.deliveryDays != null
                ? `${s.deliveryDays} working days`
                : "Confirmed delivery schedule"}
            </div>
            <div className="text-sm text-granite/70">Typical delivery time</div>
          </div>
          <div>
            <div className="font-semibold text-granite">Personal service</div>
            <div className="text-sm text-granite/70">
              A family advisor on WhatsApp
            </div>
          </div>
        </div>
      </section>

      {/* Four collections */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-serif text-3xl font-semibold text-granite">
          Find the right memorial
        </h2>
        <p className="mt-1 text-sm text-granite/75">
          Four collections, from simple headstones to full glass tombstones.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c) => (
            <Link
              key={c.category}
              to={`/catalogue?category=${c.category}`}
              className="group overflow-hidden rounded-2xl border border-black/10 bg-white p-3 transition hover:border-plum"
            >
              <div className="aspect-square overflow-hidden rounded-xl bg-granite">
                <img
                  src={`/assets/${c.image}`}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 font-serif text-xl font-semibold text-granite group-hover:text-plum">
                {c.title}
              </div>
              <div className="text-sm text-granite/70">View collection →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-semibold text-granite">
            How it works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "1",
                title: "Choose a design",
                desc: "Browse the catalogue by material and budget.",
              },
              {
                step: "2",
                title: "Personalise",
                desc: "Add names, dates, verse and photo details.",
              },
              {
                step: "3",
                title: "Confirm and pay",
                desc: "Approve the proof, then pay a deposit in USD.",
              },
              {
                step: "4",
                title: "Delivered",
                desc: "Made, delivered and installed at the grave.",
              },
            ].map((item) => (
              <div key={item.step}>
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-plum text-sm font-semibold text-white">
                  {item.step}
                </div>
                <h3 className="mt-3 font-semibold text-granite">{item.title}</h3>
                <p className="mt-1 text-sm text-granite/75">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-plum p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold">
              Speak with a family advisor
            </h2>
            <p className="mt-1 text-sm text-white/85">
              We reply on WhatsApp: {s.whatsappDisplay}
            </p>
          </div>
          <a
            href={`https://wa.me/${s.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full bg-white px-6 text-sm font-semibold text-plum transition hover:bg-cream"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

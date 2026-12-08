import { Link, NavLink } from "react-router-dom";

export function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-plum underline underline-offset-8" : "text-granite hover:text-plum"
    }`;

  const mobileTabClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors ${
      isActive ? "text-plum" : "text-granite/70"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/assets/logo.jpg"
              alt="Tafadzwa Memorial Services"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/catalogue" className={linkClass}>
              Catalogue
            </NavLink>
            <NavLink to="/our-work" className={linkClass}>
              Our work
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
            <Link
              to="/quote"
              className="inline-flex min-h-[44px] items-center rounded-full bg-plum px-5 text-sm font-medium text-white transition hover:bg-plum-dark"
            >
              Get a Quote
            </Link>
          </nav>

          <Link
            to="/quote"
            className="inline-flex min-h-[40px] items-center rounded-full bg-plum px-4 text-xs font-semibold text-white md:hidden"
          >
            Get a Quote
          </Link>
        </div>
      </header>

      {/* Twitter-like bottom app bar on mobile */}
      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-black/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <NavLink to="/" className={mobileTabClass} end>
          <span className="text-base" aria-hidden="true">🏠</span>
          <span>Home</span>
        </NavLink>
        <NavLink to="/catalogue" className={mobileTabClass}>
          <span className="text-base" aria-hidden="true">🪦</span>
          <span>Catalogue</span>
        </NavLink>
        <NavLink to="/our-work" className={mobileTabClass}>
          <span className="text-base" aria-hidden="true">🖼️</span>
          <span>Our work</span>
        </NavLink>
        <NavLink to="/contact" className={mobileTabClass}>
          <span className="text-base" aria-hidden="true">📞</span>
          <span>Contact</span>
        </NavLink>
      </nav>
    </>
  );
}

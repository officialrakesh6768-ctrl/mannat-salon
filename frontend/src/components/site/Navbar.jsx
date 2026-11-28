import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../data/site";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed inset-x-0 top-0 z-50 nav-shell ${scrolled || open ? "nav-scrolled" : ""}`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12" aria-label="Main">
        <a
          href="/"
          className="flex items-center"
          aria-label="Mannat Hair & Beauty Salon home"
          data-testid="nav-wordmark"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/new-logo-transparent.png"
            alt="Mannat Hair & Beauty Salon"
            width="1774"
            height="887"
            className="h-[76px] w-auto object-contain md:h-[84px]"
          />
        </a>

        <ul className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link" data-testid={`nav-link-${l.label.toLowerCase()}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="/#booking" className="btn btn-dark hidden whitespace-nowrap md:inline-flex" data-testid="nav-book-appointment-btn">
            Book Appointment
          </a>
          <button
            type="button"
            className="lg:hidden p-2 text-[var(--espresso)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            data-testid="nav-mobile-toggle"
          >
            {open ? <X size={22} strokeWidth={1.4} /> : <Menu size={22} strokeWidth={1.4} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-[var(--line)] px-6 pb-8 pt-4" data-testid="nav-mobile-menu">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-[var(--line)] py-4 font-serif text-3xl text-[var(--espresso)]"
                  data-testid={`nav-mobile-link-${l.label.toLowerCase()}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/#booking" onClick={() => setOpen(false)} className="btn btn-dark mt-6 w-full justify-center" data-testid="nav-mobile-book-btn">
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
};

import { BUSINESS, NAV_LINKS, SERVICE_CATEGORIES, SOCIALS } from "../../data/site";

export const Footer = () => (
  <footer data-testid="site-footer" className="bg-[var(--espresso)] text-[var(--ivory)]">
    <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-20 md:px-12">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="/" aria-label="Mannat Hair & Beauty Salon home" className="inline-flex">
            <img
              src="/images/new-logo-transparent.png"
              alt="Mannat Hair & Beauty Salon"
              width="1774"
              height="887"
              loading="lazy"
              className="h-[88px] w-auto object-contain brightness-0 invert opacity-90 md:h-[104px]"
            />
          </a>
          <p className="mt-8 max-w-sm font-serif text-2xl italic text-[#E4D7C7]">A little time, beautifully spent.</p>
        </div>
        <FooterCol title="Explore" className="md:col-span-2">
          {[...NAV_LINKS, { label: "Book Appointment", href: "/#booking" }].map((l) => (
            <a key={l.href} href={l.href} className="footer-link" data-testid={`footer-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}>{l.label}</a>
          ))}
        </FooterCol>
        <FooterCol title="Services" className="md:col-span-2">
          {SERVICE_CATEGORIES.map((c) => (
            <a key={c.id} href="/services" className="footer-link">{c.title}</a>
          ))}
        </FooterCol>
        <FooterCol title="Contact" className="md:col-span-3">
          <a href={BUSINESS.phoneHref} className="footer-link" data-testid="footer-phone-link">{BUSINESS.phone}</a>
          <a href={`mailto:${BUSINESS.email}`} className="footer-link break-all" data-testid="footer-email-link">{BUSINESS.email}</a>
          {BUSINESS.address && <span className="text-sm text-[#CFC2B3]">{BUSINESS.address}</span>}
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="footer-link">{s.label}</a>
          ))}
        </FooterCol>
      </div>
      <div className="mt-20 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs tracking-wide text-[#CFC2B3] md:flex-row md:justify-between">
        <p data-testid="footer-copyright">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        <a href="/" className="footer-link !text-xs">Back to top ↑</a>
      </div>
    </div>
  </footer>
);

const FooterCol = ({ title, className, children }) => (
  <div className={className}>
    <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#D9A08F]">{title}</p>
    <div className="flex flex-col gap-3">{children}</div>
  </div>
);

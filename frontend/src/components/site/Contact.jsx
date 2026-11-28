import { Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS, SOCIALS } from "../../data/site";
import { Reveal, Eyebrow } from "./Reveal";
import { EnquiryForm } from "./EnquiryForm";

export const Contact = () => (
  <section id="contact" data-testid="contact-section" className="section">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-20">
      <Reveal className="lg:col-span-5">
        <Eyebrow>Contact</Eyebrow>
        <h2 className="section-title mt-6">
          Let's <em className="accent-italic">talk.</em>
        </h2>
        <p className="font-serif text-2xl text-[var(--espresso)] mt-8">{BUSINESS.name}</p>
        <ul className="mt-8 border-t border-[var(--line)]">
          <li className="contact-row">
            <Phone size={18} strokeWidth={1.3} />
            <a href={BUSINESS.phoneHref} className="contact-link" data-testid="contact-phone-link">{BUSINESS.phone}</a>
          </li>
          <li className="contact-row">
            <Mail size={18} strokeWidth={1.3} />
            <a href={`mailto:${BUSINESS.email}`} className="contact-link break-all" data-testid="contact-email-link">{BUSINESS.email}</a>
          </li>
          {BUSINESS.address && (
            <li className="contact-row">
              <MapPin size={18} strokeWidth={1.3} />
              <span className="contact-link" data-testid="contact-address">{BUSINESS.address}</span>
            </li>
          )}
        </ul>
        {SOCIALS.length > 0 && (
          <div className="mt-8 flex gap-6" data-testid="contact-socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="nav-link">{s.label}</a>
            ))}
          </div>
        )}
        {BUSINESS.address && (
          <div className="mt-10 aspect-[4/3] w-full overflow-hidden border border-[var(--line)]" data-testid="contact-map">
            <iframe
              title="Salon location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&output=embed`}
              className="h-full w-full grayscale-[40%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
        <h3 className="font-serif text-3xl text-[var(--espresso)] mb-10">Send us an enquiry</h3>
        <EnquiryForm variant="contact" />
      </Reveal>
    </div>
  </section>
);

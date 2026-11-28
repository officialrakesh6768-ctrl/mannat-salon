import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "../../data/site";
import { Reveal, ImageReveal, Eyebrow } from "./Reveal";

const ServiceBlock = ({ category, index, onBook }) => {
  const reversed = index % 2 === 1;
  return (
    <article
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
      data-testid={`service-category-${category.id}`}
    >
      <div className={`lg:col-span-6 ${reversed ? "lg:order-2 lg:col-start-7" : ""}`}>
        <ImageReveal src={category.image} alt={category.alt} className="aspect-[4/3] w-full lg:aspect-[5/4]" />
      </div>
      <div className={`lg:col-span-5 ${reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
        <Reveal>
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-xl italic text-[var(--terracotta-deep)]">{String(index + 1).padStart(2, "0")}</span>
            <Eyebrow className="!mb-0">{category.lead}</Eyebrow>
          </div>
          <h3 className="service-title mt-4">{category.title}</h3>
          <p className="body mt-5 max-w-md">{category.description}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-8 border-t border-[var(--line)]">
            {category.items.map((item) => (
              <li key={item} className="service-row" data-testid={`service-item-${item.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                <span className="font-serif text-xl text-[var(--espresso)] md:text-2xl">{item}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-soft)] whitespace-nowrap">Contact for Pricing</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onBook(category.items[0])}
            className="link-arrow mt-8"
            data-testid={`service-book-btn-${category.id}`}
          >
            Book {category.title} <ArrowUpRight size={15} strokeWidth={1.5} />
          </button>
        </Reveal>
      </div>
    </article>
  );
};

export const Services = ({ onBook }) => (
  <section id="services" data-testid="services-section" className="section">
    <div className="mx-auto max-w-[1440px] px-6 md:px-12">
      <Reveal className="mb-20 grid grid-cols-1 gap-8 lg:mb-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow>Our Services</Eyebrow>
          <h2 className="section-title mt-6">
            Rituals for hair, <em className="accent-italic">skin</em> &amp; brows.
          </h2>
        </div>
        <p className="body self-end lg:col-span-4 lg:col-start-9">
          Every treatment is tailored to you. Pricing depends on your hair, skin and the result you're looking for —
          please get in touch and we'll be happy to advise.
        </p>
      </Reveal>
      <div className="flex flex-col gap-24 lg:gap-36">
        {SERVICE_CATEGORIES.map((c, i) => (
          <ServiceBlock key={c.id} category={c} index={i} onBook={onBook} />
        ))}
      </div>
    </div>
  </section>
);

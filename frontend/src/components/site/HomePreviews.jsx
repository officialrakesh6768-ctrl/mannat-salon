import { ArrowUpRight } from "lucide-react";
import { GALLERY, SERVICE_CATEGORIES } from "../../data/site";

const PREVIEWS = [
  {
    href: "/about",
    eyebrow: "About the Salon",
    title: "Beauty, in your own time.",
    description: "Get to know our calm, welcoming salon and our personal approach to beauty.",
    image: "/images/about.jpg",
    alt: "Bright, welcoming salon interior",
    link: "Discover Mannat",
  },
  {
    href: "/services",
    eyebrow: "Our Services",
    title: "Rituals for hair, skin & brows.",
    description: `${SERVICE_CATEGORIES.slice(0, 3).map((service) => service.title).join(", ")} and more, tailored to you.`,
    image: SERVICE_CATEGORIES[0].image,
    alt: SERVICE_CATEGORIES[0].alt,
    link: "Explore our services",
  },
  {
    href: "/gallery",
    eyebrow: "Gallery",
    title: "A study in beauty.",
    description: "See a selection of hairstyles, treatments and moments from inside the salon.",
    image: GALLERY[0].src,
    alt: GALLERY[0].alt,
    link: "View the gallery",
  },
  {
    href: "/contact",
    eyebrow: "Contact",
    title: "Let's talk.",
    description: "Questions or ready to visit? Get in touch and we’ll be happy to help.",
    image: "/images/g-interior.jpg",
    alt: "Bright salon reception interior",
    link: "Get in touch",
  },
];

export const HomePreviews = () => (
  <section className="section bg-[var(--white)]" aria-label="Explore Mannat">
    <div className="mx-auto max-w-[1440px] px-6 md:px-12">
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow">Explore Mannat</p>
        <h2 className="section-title mt-5">Your beauty experience, <em className="accent-italic">all in one place.</em></h2>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {PREVIEWS.map((preview) => (
          <article key={preview.href} className="flex flex-col">
            <a href={preview.href} className="group relative mb-6 block overflow-hidden">
              <img
                src={preview.image}
                alt={preview.alt}
                className="aspect-[4/3] w-full object-cover img-zoom"
                loading="lazy"
              />
            </a>
            <p className="eyebrow">{preview.eyebrow}</p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-[var(--espresso)]">{preview.title}</h3>
            <p className="body mt-3 flex-1">{preview.description}</p>
            <a href={preview.href} className="link-arrow mt-6 self-start">
              {preview.link} <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

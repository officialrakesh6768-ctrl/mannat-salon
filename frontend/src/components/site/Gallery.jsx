import { GALLERY } from "../../data/site";
import { Reveal, ImageReveal, Eyebrow } from "./Reveal";

export const Gallery = () => (
  <section id="gallery" data-testid="gallery-section" className="section bg-[var(--white)]">
    <div className="mx-auto max-w-[1440px] px-6 md:px-12">
      <Reveal className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>Gallery</Eyebrow>
          <h2 className="section-title mt-6">
            A study in <em className="accent-italic">beauty.</em>
          </h2>
        </div>
        <p className="body max-w-sm">Hairstyles, colour, highlights, facials and moments from inside the salon.</p>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:auto-rows-[260px] md:grid-cols-12 lg:auto-rows-[300px]">
        {GALLERY.map((g, i) => (
          <figure key={g.src} className={`group relative ${g.span}`} data-testid={`gallery-item-${i}`}>
            <ImageReveal src={g.src} alt={g.alt} className="aspect-[4/5] h-full w-full md:aspect-auto" />
            <figcaption className="gallery-caption">{g.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

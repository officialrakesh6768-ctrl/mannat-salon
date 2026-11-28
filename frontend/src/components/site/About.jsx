import { Reveal, ImageReveal, Eyebrow } from "./Reveal";

export const About = () => (
  <section id="about" data-testid="about-section" className="section bg-[var(--white)]">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-20">
      <div className="lg:col-span-6">
        <ImageReveal src="/images/about.jpg" alt="Bright, welcoming salon interior" className="aspect-[4/5] w-full" testId="about-image" />
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <Reveal>
          <Eyebrow>About the Salon</Eyebrow>
          <h2 className="section-title mt-6" data-testid="about-heading">
            Beauty, in your <em className="accent-italic">own</em> time.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="body-lg mt-8">
            Mannat Hair &amp; Beauty Salon is a destination for personalized beauty services — a calm, welcoming space
            where hair, skin and brow care are shaped entirely around you.
          </p>
          <p className="body mt-5">
            We believe in professional care, honest advice and attention to the smallest details. Whether you are here for
            a quick threading appointment or a full colour transformation, your comfort and satisfaction guide everything we do.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-12 grid grid-cols-3 gap-6 border-t border-[var(--line)] pt-8">
          {["Hair", "Skin", "Brows"].map((w) => (
            <div key={w}>
              <p className="font-serif text-3xl italic text-[var(--espresso)]">{w}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--text-soft)]">Care</p>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);

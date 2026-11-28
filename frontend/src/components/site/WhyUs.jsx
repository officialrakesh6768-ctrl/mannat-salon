import { REASONS } from "../../data/site";
import { Reveal, Eyebrow } from "./Reveal";

export const WhyUs = () => (
  <section id="why-us" data-testid="why-us-section" className="section">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <Eyebrow>Why Mannat</Eyebrow>
            <h2 className="section-title mt-6" data-testid="why-us-heading">
              The Art of Looking <em className="accent-italic">Your Best.</em>
            </h2>
          </Reveal>
        </div>
      </div>
      <ol className="lg:col-span-6 lg:col-start-7">
        {REASONS.map((r, i) => (
          <Reveal as="li" key={r.title} delay={i * 0.05} className="reason-row">
            <span className="font-serif text-lg italic text-[var(--terracotta-deep)]">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="font-serif text-2xl text-[var(--espresso)] md:text-3xl">{r.title}</h3>
              <p className="body mt-2">{r.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

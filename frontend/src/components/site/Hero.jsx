import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

export const Hero = () => (
  <section id="home" data-testid="hero-section" className="relative pt-28 md:pt-32">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 pb-16 md:px-12 lg:grid-cols-12 lg:gap-10 lg:pb-24">
      <div className="flex flex-col justify-center lg:col-span-6 lg:py-10">
        <motion.p {...fade(0)} className="eyebrow mb-8">Hair · Skin · Beauty Rituals</motion.p>
        <motion.h1 {...fade(0.1)} className="hero-title" data-testid="hero-headline">
          A little time,
          <br />
          <em className="accent-italic">beautifully</em>
          <br />
          spent.
        </motion.h1>
        <motion.p {...fade(0.25)} className="body-lg mt-8 max-w-md" data-testid="hero-supporting-text">
          Hair, skin, and beauty rituals shaped around you. Discover your beauty experience at Mannat Hair &amp; Beauty Salon.
        </motion.p>
        <motion.div {...fade(0.35)} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a href="/services" className="btn btn-dark justify-center" data-testid="hero-discover-services-btn">
            Discover Our Services <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
          <a href="/about" className="btn btn-outline justify-center" data-testid="hero-explore-salon-btn">
            Explore the Salon
          </a>
        </motion.div>
      </div>

      <div className="relative lg:col-span-6">
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="hero-frame -mx-6 overflow-hidden md:mx-0"
        >
          <img
            src="/images/hero.jpg"
            alt="Woman with long dark hair in soft natural light"
            className="h-full w-full object-cover object-[50%_30%]"
            fetchpriority="high"
            data-testid="hero-image"
          />
        </motion.div>
        <div className="hero-caption hidden md:flex">
          <span className="font-serif text-2xl italic">Mannat</span>
          <span className="eyebrow !mb-0">Hair &amp; Beauty Salon</span>
        </div>
      </div>
    </div>
  </section>
);

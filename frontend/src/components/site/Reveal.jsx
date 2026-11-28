import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 18, className = "", as = "div" }) => {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
};

export const ImageReveal = ({ src, alt, className = "", imgClassName = "", testId, eager = false }) => (
  <motion.div
    className={`overflow-hidden bg-[var(--ivory-deep)] ${className}`}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 1.1, ease: "easeOut" }}
    data-testid={testId}
  >
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`h-full w-full object-cover img-zoom ${imgClassName}`}
    />
  </motion.div>
);

export const Eyebrow = ({ children, className = "" }) => (
  <p className={`eyebrow ${className}`}>{children}</p>
);

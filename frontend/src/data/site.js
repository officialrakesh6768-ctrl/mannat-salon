const env = process.env;

export const BUSINESS = {
  name: "Mannat Hair & Beauty Salon",
  wordmark: "MANNAT",
  email: "Kiranvirbrar@yahoo.ca",
  phone: "+1 604-372-4375",
  phoneHref: "tel:+16043724375",
  address: env.REACT_APP_SALON_ADDRESS || "",
};

export const SOCIALS = [
  { label: "Instagram", url: env.REACT_APP_INSTAGRAM_URL },
  { label: "Facebook", url: env.REACT_APP_FACEBOOK_URL },
  { label: "TikTok", url: env.REACT_APP_TIKTOK_URL },
].filter((s) => Boolean(s.url));

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_CATEGORIES = [
  {
    id: "threading",
    title: "Threading & Eyebrow",
    lead: "Precise, gentle shaping",
    description: "Clean, defined brows and smooth skin, shaped with a careful hand to suit your features.",
    image: "/images/threading.jpg",
    alt: "Eyebrow threading treatment in progress",
    items: ["Eyebrow Threading", "Facial Threading"],
  },
  {
    id: "waxing",
    title: "Waxing",
    lead: "Smooth, lasting results",
    description: "Comfortable, hygienic waxing for face and body, finished with soothing aftercare.",
    image: "/images/waxing.jpg",
    alt: "Close-up of eyebrow grooming",
    items: ["Full Body Waxing", "Facial Waxing", "Eyebrow Waxing"],
  },
  {
    id: "facials",
    title: "Facial Treatments",
    lead: "Skin, restored",
    description: "Calming facial rituals and skincare treatments tailored to your skin and how it feels today.",
    image: "/images/facial.jpg",
    alt: "Client receiving a facial treatment",
    items: ["Professional Facial Treatments", "Customized Skincare Treatments"],
  },
  {
    id: "laser",
    title: "Laser",
    lead: "Long-term smoothness",
    description: "Professional laser hair removal, planned around a consultation and your comfort.",
    image: "/images/laser.jpg",
    alt: "Laser hair removal treatment on a leg",
    items: ["Laser Hair Removal"],
  },
  {
    id: "women-hair",
    title: "Women's Hair",
    lead: "Cut, colour & style",
    description: "From a fresh cut to soft highlights and occasion styling — hair designed around you.",
    image: "/images/women-hair.jpg",
    alt: "Stylist curling a client's hair",
    items: ["Women's Haircuts", "Hair Colour", "Hair Highlights", "Hair Styling"],
  },
  {
    id: "men-hair",
    title: "Men's Hair",
    lead: "Sharp & considered",
    description: "Tailored cuts and natural-looking colour, finished with attention to every detail.",
    image: "/images/men-hair.jpg",
    alt: "Barber cutting a man's hair with scissors",
    items: ["Men's Haircuts", "Men's Hair Colour"],
  },
];

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((c) => c.items);

export const GALLERY = [
  { src: "/images/g-beauty.jpg", alt: "Natural beauty portrait", label: "Beauty", span: "md:col-span-5 md:row-span-2" },
  { src: "/images/g-highlights.jpg", alt: "Long hair with blonde highlights", label: "Highlights", span: "md:col-span-4" },
  { src: "/images/g-facial.jpg", alt: "Facial treatment with mask", label: "Facials", span: "md:col-span-3" },
  { src: "/images/g-interior.jpg", alt: "Bright salon reception interior", label: "The Salon", span: "md:col-span-7" },
  { src: "/images/g-transformation.jpg", alt: "Soft wavy hair transformation", label: "Transformations", span: "md:col-span-4 md:row-span-2" },
  { src: "/images/g-colour.jpg", alt: "Blonde balayage hair colour", label: "Colour", span: "md:col-span-4" },
  { src: "/images/g-styling.jpg", alt: "Client styling her hair", label: "Styling", span: "md:col-span-4" },
  { src: "/images/g-salon.jpg", alt: "Salon chairs facing round mirrors", label: "Interior", span: "md:col-span-8" },
];

export const REASONS = [
  { title: "Personalized Beauty Services", text: "Every appointment begins with listening — your style, your skin, your time." },
  { title: "Professional Care", text: "Skilled, attentive hands and a calm, considered approach to every treatment." },
  { title: "Attention to Detail", text: "The finishing touches are where beauty lives. We never rush them." },
  { title: "Quality Products", text: "Thoughtfully chosen products that treat your hair and skin with respect." },
  { title: "Welcoming Environment", text: "A warm, unhurried space where you can simply sit back and unwind." },
];

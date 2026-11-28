import { Reveal, ImageReveal, Eyebrow } from "./Reveal";
import { EnquiryForm } from "./EnquiryForm";

const BOOKING_GALLERY = [
  { src: "/images/g-styling.jpg", alt: "Client having her hair styled at the salon" },
  { src: "/images/g-highlights.jpg", alt: "Long hair with blonde highlights" },
  { src: "/images/g-facial.jpg", alt: "Client receiving a facial treatment" },
];

export const Booking = ({ presetService }) => (
  <section id="booking" data-testid="booking-section" className="section bg-[var(--white)]">
    <div className="mx-auto max-w-[1440px] px-6 md:px-12">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow>Appointments</Eyebrow>
            <h2 className="section-title mt-6">
              Reserve a <em className="accent-italic">moment</em> for yourself.
            </h2>
            <p className="body mt-6">
              Share a few details and your preferred date. We'll get back to you to confirm availability and answer any questions.
            </p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7 lg:col-start-6 lg:pt-4">
          <EnquiryForm variant="booking" presetService={presetService} />
        </Reveal>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3" aria-label="Salon moments">
        {BOOKING_GALLERY.map((image) => (
          <ImageReveal
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="aspect-[4/3] w-full"
          />
        ))}
      </div>
    </div>
  </section>
);

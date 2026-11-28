import { Hero } from "../components/site/Hero";
import { HomePreviews } from "../components/site/HomePreviews";
import { WhyUs } from "../components/site/WhyUs";
import { Booking } from "../components/site/Booking";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <HomePreviews />
      <WhyUs />
      <Booking />
    </main>
  );
}

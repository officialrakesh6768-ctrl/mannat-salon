import { useState } from "react";
import { Services } from "../components/site/Services";
import { Booking } from "../components/site/Booking";

export default function ServicesPage() {
  const [presetService, setPresetService] = useState("");

  const bookService = (service) => {
    setPresetService(service);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main id="main">
      <Services onBook={bookService} />
      <Booking presetService={presetService} />
    </main>
  );
}

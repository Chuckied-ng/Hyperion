import { useState } from "react";
import Navbar from "./hyperion/Navbar";
import Hero from "./hyperion/Hero";
import About from "./hyperion/About";
import DiagonalDivider from "./hyperion/DiagonalDivider";
import Vision from "./hyperion/Vision";
import WhyUs from "./hyperion/WhyUs";
import CoreValues from "./hyperion/CoreValues";
import Services from "./hyperion/Services";
import FaqTestimonials from "./hyperion/FaqTestimonials";
import Contact from "./hyperion/Contact";
import Footer from "./hyperion/Footer";
import BookingModal from "./hyperion/BookingModal";

export default function HyperionSite() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        color: "#1A1A2E",
        backgroundColor: "#F5F6F2",
      }}
    >
      <Navbar onScrollTo={scrollTo} onBookNow={() => setBookingOpen(true)} />
      <Hero onScrollTo={scrollTo} onBookNow={() => setBookingOpen(true)} />
      <About />
      <DiagonalDivider />
      <Vision />
      <CoreValues />
      <DiagonalDivider />
      <WhyUs />
      <Services />
      <FaqTestimonials />
      <Contact />
      <Footer onScrollTo={scrollTo} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}



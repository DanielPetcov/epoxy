import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BeforeAfter from "./components/BeforeAfter";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Gallery from "./components/Gallery";
import CallToAction from "./components/CallToAction";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <BeforeAfter />
      <Services />
      <WhyUs />
      <Gallery />
      <CallToAction />
      <ContactForm />
      <Footer />
    </main>
  );
}

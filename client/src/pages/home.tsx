import Navigation from "@/components/navigation";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Ecosystem from "@/components/sections/ecosystem";
import Testimonials from "@/components/sections/testimonials";
import Portfolio from "@/components/sections/portfolio";
import Booking from "@/components/sections/booking";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="bg-deep-black text-white font-sans overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Ecosystem />
      <Testimonials />
      <Portfolio />
      <Booking />
      <Footer />
    </div>
  );
}

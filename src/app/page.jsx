import Hero from "./conponents/Hero";
import AboutUs from "./conponents/AboutUs";
import Programs from "./conponents/Programs/Programs";
import Testimoni from "./conponents/Testimoni";
import Contact from "./conponents/Contact";
import Footer from "./conponents/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutUs />
      <Programs />
      <Testimoni />
      <Contact />
      <Footer />
    </main>
  );
}

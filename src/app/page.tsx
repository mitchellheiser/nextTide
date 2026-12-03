import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Audiences, Work, Services, Experience } from "@/components/Sections";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Audiences />
        <Work />
        <Services />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

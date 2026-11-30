import { About } from "@/components/About";
import { Catalog } from "@/components/Catalog";
import { Contact } from "@/components/Contact";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Catalog />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Categories from "@/components/Categories";
import Editorial from "@/components/Editorial";
import Trending from "@/components/Trending";
import { Values, Newsletter, Footer } from "@/components/PageSections";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Categories />
        <Editorial />
        <Trending />
        <Values />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

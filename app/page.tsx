import { Chapters } from "@/components/Chapters";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LaterChapters } from "@/components/LaterChapters";
import { Menu } from "@/components/Menu";
import { Navbar } from "@/components/Navbar";
import { Reservation } from "@/components/Reservation";
import { SkipLink } from "@/components/SkipLink";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="contenuto">
        <Hero />
        <Chapters />
        <Menu />
        <LaterChapters />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}

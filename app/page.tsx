import CounterSection from "@/components/CounterSection";
import Venue from "@/components/Venue";
import { SeriesOFJoy } from "@/components/SeriesOFJoy";
import Khuasekhidmat from "@/components/Khuasekhidmat";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CounterSection />
      <Venue />
      <SeriesOFJoy />
      <Khuasekhidmat />
      <Footer />
    </>
  );
}

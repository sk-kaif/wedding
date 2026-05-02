import CounterSection from "@/components/CounterSection";
import Venue from "@/components/Venue";
import { SeriesOFJoy } from "@/components/SeriesOFJoy";
import Khuasekhidmat from "@/components/Khuasekhidmat";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import DoorOverlay from "@/components/DoorOverlay";
import QuoteSections from "@/components/QuoteSections";

export default function Home() {
  return (
    <DoorOverlay>
      <main>
        <HeroSection />
        <CounterSection />
        <QuoteSections startAnimation={true} />
        <SeriesOFJoy />
        <Venue />
        {/* <Khuasekhidmat /> */}
        <Footer />
      </main>
    </DoorOverlay>
  );
}

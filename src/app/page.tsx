import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { VillaScrollJourney } from "@/components/VillaScrollJourney";
import { DestinationSection } from "@/components/DestinationSection";
import { ResidencesSection } from "@/components/ResidencesSection";

const ResidenceModal = dynamic(() =>
  import("@/components/ResidenceModal").then((m) => m.ResidenceModal)
);
const GallerySection = dynamic(() =>
  import("@/components/GallerySection").then((m) => m.GallerySection)
);
const BookingSection = dynamic(() =>
  import("@/components/BookingSection").then((m) => m.BookingSection)
);
const PhilosophyAndClosing = dynamic(() =>
  import("@/components/PhilosophyAndClosing").then(
    (m) => m.PhilosophyAndClosing
  )
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <VillaScrollJourney />
        <DestinationSection />
        <ResidencesSection />
        <GallerySection />
        <BookingSection />
        <PhilosophyAndClosing />
      </main>
      <ResidenceModal />
    </>
  );
}

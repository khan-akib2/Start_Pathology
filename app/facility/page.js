import Header from "../components/Header";
import FacilityShowcase from "../components/FacilityShowcase";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";

export const metadata = {
  title: "Our Diagnostic Facility | Star Pathology Laboratory",
  description: "Take a virtual tour of Star Pathology Laboratory's sterile clinical environments, automated diagnostic machinery, and reception waiting lobbies in Shilphata.",
};

export default function FacilityPage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        <FacilityShowcase />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}

import Header from "../components/Header";
import Location from "../components/Location";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export const metadata = {
  title: "Location & Contacts | Star Pathology Laboratory",
  description: "Find Star Pathology Laboratory at Shop No. 2, Jay Yogeshwar Niwas, Shilphata, Maharashtra. View maps, hours, phone numbers, and submit inquiries.",
};

export default function LocationPage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        <Location />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

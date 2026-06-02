import Header from "../components/Header";
import Services from "../components/Services";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export const metadata = {
  title: "Clinical Specialties & Services | Star Pathology Laboratory",
  description: "Star Pathology Laboratory provides testing divisions for Clinical Biochemistry, Hematology, Clinical Pathology, and Specialized Hormones/Immunology.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        <Services />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

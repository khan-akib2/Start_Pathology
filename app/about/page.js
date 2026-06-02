import Header from "../components/Header";
import AboutUs from "../components/AboutUs";
import WhyPatientsTrustUs from "../components/WhyPatientsTrustUs";
import QualityCommitment from "../components/QualityCommitment";
import Footer from "../components/Footer";

const owner = process.env.NEXT_PUBLIC_OWNER_NAME || "Zaid Siddiqui";

export const metadata = {
  title: "About Us | Star Pathology Laboratory",
  description: `Learn about Star Pathology Laboratory founded by ${owner} in Shilphata, Maharashtra. Our mission is diagnostic accuracy, ethical clinical practices, and patient care.`,
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        <AboutUs />
        <WhyPatientsTrustUs />
        <QualityCommitment />
      </main>
      <Footer />
    </>
  );
}

import Header from "../components/Header";
import LabExcellence from "../components/LabExcellence";
import QualityCommitment from "../components/QualityCommitment";
import Footer from "../components/Footer";

export const metadata = {
  title: "Clinical Excellence | Star Pathology Laboratory",
  description: "Star Pathology Laboratory maintains strict NABL benchmarks, automated chemistry testing analyzers, and MD pathologist manual validation checks.",
};

export default function ExcellencePage() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-20">
        <LabExcellence />
        <QualityCommitment />
      </main>
      <Footer />
    </>
  );
}

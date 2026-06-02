import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

const owner = process.env.NEXT_PUBLIC_OWNER_NAME || "Zaid Siddiqui";

export const metadata = {
  metadataBase: new URL("https://starpathology.com"),
  title: "Star Pathology Laboratory | Diagnostic & Pathology Services in Shilphata",
  description:
    `Star Pathology Laboratory provides accurate pathology testing, blood tests, health checkups, and diagnostic services in Shilphata, Maharashtra. Supervised by ${owner}.`,
  keywords: [
    "Star Pathology Laboratory",
    "Pathology Laboratory Shilphata",
    "Blood Test Shilphata",
    "Diagnostic Center Shilphata",
    "Full Body Checkup Shilphata",
    "Diabetes Test Shilphata",
    "Thyroid Test Shilphata",
    `${owner} Pathology`,
  ],
  authors: [{ name: owner }],
  openGraph: {
    title: "Star Pathology Laboratory | Diagnostic & Pathology Services in Shilphata",
    description:
      "Star Pathology Laboratory provides accurate pathology testing, blood tests, health checkups, and diagnostic services in Shilphata, Maharashtra.",
    url: "https://starpathology.com",
    siteName: "Star Pathology Laboratory",
    images: [
      {
        url: "/images/hero_laboratory.png",
        width: 1200,
        height: 630,
        alt: "Star Pathology Laboratory Facility",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased text-text-dark bg-bg-light">
        <SmoothScroll>
          <div className="flex flex-col min-h-screen">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}

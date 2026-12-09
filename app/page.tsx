import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyUs from "@/components/home/WhyUs";
import Steps from "@/components/home/Steps";
import GalleryPreview from "@/components/home/GalleryPreview";
import Reviews from "@/components/home/Reviews";
import Pricing from "@/components/home/Pricing";
import ServiceArea from "@/components/home/ServiceArea";
import Faq from "@/components/home/Faq";
import QuoteSection from "@/components/home/QuoteSection";
import ActionBar from "@/components/home/ActionBar";

const description =
  "Pool maintenance, equipment repair, and renovation in New Orleans, Metairie, and the Northshore. Licensed and insured. Call (504) 450-3496 for a free quote.";

export const metadata: Metadata = {
  title: { absolute: "Premium Pool Services in New Orleans | NOLA Pool Solutions" },
  description,
  openGraph: {
    title: "Premium Pool Services in New Orleans | NOLA Pool Solutions",
    description,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="nps home">
      <Hero />
      <Services />
      <WhyUs />
      <GalleryPreview />
      <Reviews />
      <Steps />
      <Pricing />
      <ServiceArea />
      <Faq />
      <QuoteSection />
      <ActionBar />
    </div>
  );
}

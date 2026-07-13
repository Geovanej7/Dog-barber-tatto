import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Footer from "@/components/layout/Footer";
import TattooOptionSelector from "@/components/tattoo/TattooOptionSelector";

export const metadata: Metadata = {
  title: "Tattoo | DOG Barber & Tattoo",
};

export default function TattooPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-radial-fade">
      <PageHeader tagline="Tattoo" />
      <div className="w-full max-w-[420px] flex-1 px-6">
        <TattooOptionSelector />
      </div>
      <Footer />
    </main>
  );
}

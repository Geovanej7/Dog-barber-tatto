import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Footer from "@/components/layout/Footer";
import ServiceSelector from "@/components/barbearia/ServiceSelector";

export const metadata: Metadata = {
  title: "Barbearia | DOG Barber & Tattoo",
};

export default function BarbeariaPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-radial-fade">
      <PageHeader tagline="Barbearia" />
      <div className="w-full max-w-[420px] flex-1 px-6">
        <ServiceSelector />
      </div>
      <Footer />
    </main>
  );
}

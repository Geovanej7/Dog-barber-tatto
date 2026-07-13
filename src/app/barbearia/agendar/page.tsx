import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import Footer from "@/components/layout/Footer";
import BookingSummaryForm from "@/components/barbearia/BookingSummaryForm";

export const metadata: Metadata = {
  title: "Agendamento | DOG Barber & Tattoo",
};

export default function AgendarPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-radial-fade">
      <PageHeader tagline="Agendamento" />
      <div className="w-full max-w-[420px] flex-1 px-6">
        <Suspense fallback={null}>
          <BookingSummaryForm />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}

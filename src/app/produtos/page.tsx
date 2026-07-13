import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import Footer from "@/components/layout/Footer";
import ProdutosCheckout from "@/components/produtos/ProdutosCheckout";

export const metadata: Metadata = {
  title: "Produtos | DOG Barber & Tattoo",
};

export default function ProdutosPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-radial-fade">
      <PageHeader tagline="Produtos" />
      <div className="w-full max-w-[420px] flex-1 px-6">
        <Suspense fallback={null}>
          <ProdutosCheckout />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}

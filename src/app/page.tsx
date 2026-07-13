import PageHeader from "@/components/layout/PageHeader";
import MenuNav from "@/components/nav/MenuNav";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-radial-fade">
      <PageHeader tagline="Tradição, estilo & arte" />
      <div className="w-full max-w-[420px] px-6">
        <MenuNav />
      </div>
      <div className="flex-1" />
      <Footer />
    </main>
  );
}

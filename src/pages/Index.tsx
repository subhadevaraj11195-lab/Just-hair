import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WomenToppersCarousel from "@/components/WomenToppersCarousel";
import MenToppersSection from "@/components/MenToppersSection";
import ProductGrid from "@/components/ProductGrid";
import PaymentSection from "@/components/PaymentSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <section className="border-y border-border bg-secondary/30 px-4 py-8 text-center md:py-10">
        <p className="mx-auto max-w-5xl text-xl font-bold leading-relaxed text-foreground md:text-2xl">
          Don’t worry about travelling—our experts will come to your place for the fitting once you order from us.
        </p>
      </section>
      <WomenToppersCarousel />
      <MenToppersSection />
      <ProductGrid />
      <PaymentSection />
      <Footer />
    </div>
  );
};

export default Index;

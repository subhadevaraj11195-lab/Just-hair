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
      <section className="border-b border-border bg-secondary/30 px-4 pt-20 pb-3 text-center md:pt-24 md:pb-4">
        <p className="font-bold text-foreground">
          Don’t worry about travelling—our experts will come to your place for the fitting once you order from us.
        </p>
      </section>
      <Hero />
      <WomenToppersCarousel />
      <MenToppersSection />
      <ProductGrid />
      <PaymentSection />
      <Footer />
    </div>
  );
};

export default Index;

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WomenToppersCarousel from "@/components/WomenToppersCarousel";
import MenToppersSection from "@/components/MenToppersSection";
import ProductGrid from "@/components/ProductGrid";
import PaymentSection from "@/components/PaymentSection";
import Footer from "@/components/Footer";
import { Bike } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <section className="border-y border-border bg-secondary/30 px-4 py-10 text-center md:py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
            <Bike className="h-8 w-8 text-primary md:h-10 md:w-10" aria-hidden="true" />
            <h2 className="animate-bounce-subtle text-3xl font-bold leading-tight text-primary motion-reduce:animate-none md:text-5xl">
              Convenient Home Fitting
            </h2>
          </div>
          <p className="mt-4 text-xl font-bold leading-snug text-foreground md:mt-5 md:text-2xl">
            DON&apos;T WORRY ABOUT TRAVELLING!
          </p>
          <p className="mt-2 max-w-4xl text-base leading-relaxed text-muted-foreground md:text-xl">
            Our experts will visit your home for professional hair system fitting.
          </p>
        </div>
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

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WomenToppersCarousel from "@/components/WomenToppersCarousel";
import MenToppersSection from "@/components/MenToppersSection";
import ProductGrid, { CollectionIntroduction } from "@/components/ProductGrid";
import PaymentSection from "@/components/PaymentSection";
import Footer from "@/components/Footer";
import { Bike } from "lucide-react";
import { useState } from "react";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <section id="home-fitting" className="scroll-mt-32 border-y border-border bg-secondary/30 px-4 py-10 text-center md:py-14">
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
      <CollectionIntroduction
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <MenToppersSection />
      <ProductGrid activeCategory={activeCategory} />
      <WomenToppersCarousel />
      <section id="about" className="scroll-mt-32 border-y border-border bg-secondary/30 px-4 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">About Us</p>
          <h2 className="mb-5 text-3xl font-serif font-bold text-foreground md:text-5xl">About Just Hair</h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Just Hair brings together hair toppers, hair systems, extensions, and hair pieces for women and men.
            Explore product photos and construction details, then reach out for a free online consultation or
            professional home fitting after ordering.
          </p>
        </div>
      </section>
      <PaymentSection />
      <Footer />
    </div>
  );
};

export default Index;

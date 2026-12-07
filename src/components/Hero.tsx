
import heroImage from "@/assets/hero-wig.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient pt-24 pb-16">

      {/* Background Image - Existing Theme Preserved */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Premium hair wigs"
          className="w-full h-full object-cover object-top opacity-50"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/40" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">

          {/* Animated Main Heading */}
          <div
            className="mb-5 animate-fade-in opacity-0"
            style={{ animationDelay: "0.2s" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight">
              WHY WORRY?
            </h1>
          </div>

          {/* Animated Free Consultation Message */}
          <div
            className="mb-8 animate-fade-in opacity-0"
            style={{ animationDelay: "0.6s" }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gradient leading-tight">
              Book a FREE Online Consultation With Us
            </h2>
          </div>

          {/* Existing Buttons - Preserved */}
          <div
            className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in opacity-0"
            style={{ animationDelay: "0.9s" }}
          >
            <a
              href="#collection"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-all duration-300 shadow-soft hover:shadow-hover"
            >
              Shop Collection
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-foreground font-medium rounded-lg border-2 border-primary/40 hover:border-primary hover:text-primary transition-all duration-300"
            >
              Contact Us
            </a>
          </div>

          {/* Animated Home Fitting Message */}
          <div
            className="animate-fade-in opacity-0"
            style={{ animationDelay: "1.2s" }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 animate-pulse">
              DON'T WORRY ABOUT TRAVELLING!
            </h2>

            <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-3">
              Our Experts Will Come to Your Place
            </h3>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Once you place your order, our experts will visit your home
              for professional hair system fitting.
            </p>

            <div className="mt-5 inline-flex items-center px-5 py-3 rounded-full border border-primary/40 bg-primary/10">
              <span className="text-primary font-semibold tracking-wide">
                Convenient Home Fitting
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Existing Decorative Background Element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

    </section>
  );
};

export default Hero;


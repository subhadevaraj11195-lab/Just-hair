import { CalendarDays, MessageCircle, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UPI_ID, WHATSAPP_NUMBER } from "@/data/products";

const PaymentSection = () => {
  return (
    <section id="payment" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">
            Book a Consultation
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            How to Order
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose a day for an 8 pm free consultation. Tap a slot to ask us on WhatsApp if it’s available.
          </p>
        </div>

        {/* Payment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Step 1 */}
          <div className="bg-card p-8 rounded-xl shadow-soft text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
              1. Contact Us
            </h3>
            <p className="text-muted-foreground text-sm">
              WhatsApp us on +918124859037 for more details and images.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-card p-8 rounded-xl shadow-soft text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <CalendarDays className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
              2. Book a Free Consultation Slot
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Select any day for an 8 pm consultation. We’ll confirm availability on WhatsApp.
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                <Button key={day} asChild variant="outline" className="h-auto min-h-12 w-full flex-col gap-0 py-2 text-sm">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, is the ${day} 8 pm slot available for a free consultation?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{day}</span>
                    <span className="text-xs text-muted-foreground">8 pm</span>
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-card p-8 rounded-xl shadow-soft text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
              3. Receive Your Hair System  
            </h3>
            <p className="text-muted-foreground text-sm">
              Share payment screenshot on WhatsApp. We’ll ship your order within 10 to 15 days.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'd like to inquire about ordering wigs.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 text-foreground font-medium rounded-lg hover:bg-green-600 transition-all duration-300 shadow-soft hover:shadow-hover">
            
            <MessageCircle size={20} />
            Chat with Us on WhatsApp
          </a>
        </div>
      </div>
    </section>);

};

export default PaymentSection;
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center h-16 md:h-20">
          {/* Logo - Left */}
          <a href="/" className="absolute left-4 flex items-center gap-2">
            <span className="text-3xl font-serif font-bold text-foreground md:text-5xl">
              Just<span className="text-primary">Hair</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#collection" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Collection
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <a href="#payment" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Payment
            </a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="absolute right-4 md:hidden p-2 text-foreground">
            
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="border-t border-border bg-primary/10 px-4 py-3 text-center">
          <p className="mx-auto flex max-w-4xl items-center justify-center gap-2 text-base font-bold leading-snug text-foreground animate-pulse motion-reduce:animate-none md:text-xl">
            <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Why worry? Book a free online consultation with us</span>
            <Sparkles className="hidden h-5 w-5 shrink-0 sm:block" aria-hidden="true" />
          </p>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen &&
        <nav className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              <a
              href="#collection"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-muted-foreground hover:text-primary transition-colors">
              
                Collection
              </a>
              <a
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-muted-foreground hover:text-primary transition-colors">
              
                About
              </a>
              <a
              href="#payment"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-muted-foreground hover:text-primary transition-colors">
              
                Payment
              </a>
              <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-muted-foreground hover:text-primary transition-colors">
              
                Contact
              </a>
            </div>
          </nav>
        }
      </div>
    </header>);

};

export default Header;
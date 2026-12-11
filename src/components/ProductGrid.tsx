import { useState } from "react";
import { products, categories, genderFilters, WigProduct } from "@/data/products";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";

interface CollectionIntroductionProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export const CollectionIntroduction = ({
  activeCategory,
  onCategoryChange,
}: CollectionIntroductionProps) => {
  const [activeGender, setActiveGender] = useState("All");

  const scrollToWomenCollection = () => {
    document.getElementById("women-collection")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="collection" className="scroll-mt-32 bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Our Collection
          </p>
          <h2 className="mb-4 text-3xl font-serif font-bold text-foreground md:text-5xl">
            Premium Hair Wigs
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Explore our handpicked selection of premium quality wigs for men and women. Each piece is crafted
            with care to give you the perfect natural look.
          </p>
        </div>

        <div className="mb-6 flex justify-center gap-3" aria-label="Browse by gender">
          {genderFilters.map((gender) => {
            const href = gender === "Men"
              ? "#men-collection"
              : gender === "Women"
                ? "#women-collection"
                : "#collection";

            return (
              <a
                key={gender}
                href={href}
                onClick={() => setActiveGender(gender)}
                aria-current={activeGender === gender ? "location" : undefined}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeGender === gender
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "bg-secondary text-secondary-foreground hover:bg-primary/20"
                }`}
              >
                {gender}
              </a>
            );
          })}
        </div>

        <div className="mb-2 flex flex-wrap justify-center gap-3" aria-label="Filter by category">
          {categories.map((category) => {
            if (category === "Topper") {
              return (
                <a
                  key={category}
                  href="#women-toppers"
                  className="rounded-full bg-muted px-5 py-2 text-xs font-medium text-muted-foreground transition-all duration-300 hover:bg-accent/20"
                >
                  {category}
                </a>
              );
            }

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  onCategoryChange(category);
                  scrollToWomenCollection();
                }}
                aria-pressed={activeCategory === category}
                className={`rounded-full px-5 py-2 text-xs font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-accent text-accent-foreground shadow-soft"
                    : "bg-muted text-muted-foreground hover:bg-accent/20"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface ProductGridProps {
  activeCategory: string;
}

const ProductGrid = ({ activeCategory }: ProductGridProps) => {
  const [selectedProduct, setSelectedProduct] = useState<WigProduct | null>(null);

  // The women's topper carousel and men's systems have dedicated sections.
  const gridProducts = products.filter(
    (product) => product.gender === "Women" && product.category !== "Topper",
  );

  const filteredProducts = gridProducts.filter(p => {
    const categoryMatch = activeCategory === "All" || p.category === activeCategory;
    const genderMatch = activeGender === "All" || p.gender === activeGender;
    return categoryMatch && genderMatch;
  });

  const handleProductClick = (product: WigProduct) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <section id="women-collection" className="scroll-mt-32 bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">
            Women&apos;s Collection
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Hair Pieces &amp; Extensions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our collection of bangs, extensions, bonding styles, and hair pieces.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index}
              onClick={() => handleProductClick(product)}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found in this category.</p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default ProductGrid;

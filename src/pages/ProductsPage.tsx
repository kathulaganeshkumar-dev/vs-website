import { useMemo, useState } from "react";
import { PackageSearch, Search, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import {
  productCategories,
  products,
  type ProductCategory,
} from "../data/products";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All categories" | ProductCategory
  >("All categories");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All categories" ||
        product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, selectedCategory]);

  const hasActiveFilters =
    selectedCategory !== "All categories" || query.trim().length > 0;

  return (
    <>
      <Seo
        title="IT Products Catalogue | Varun Systems"
        description="Browse computers, servers, printers, UPS systems, network equipment, surveillance systems and more."
      />
      <section className="page-hero page-hero--simple page-hero--products">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <h1>Explore the technology your organization relies on.</h1>
            <p>
              Browse product categories listed by Varun Systems and send an
              enquiry about the equipment you need.
            </p>
          </div>
        </div>
        <span className="page-hero__shape page-hero__shape--one" aria-hidden="true" />
      </section>

      <section className="catalogue-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="Browse the catalogue"
            title="Product categories"
            body="Explore the equipment categories supported by Varun Systems, from business computing and print to networking, security and collaboration."
          />

          <div className="catalogue-controls">
            <div className="catalogue-search">
              <label htmlFor="product-search">Search products</label>
              <div className="catalogue-search__field">
                <Search size={18} aria-hidden="true" />
                <input
                  id="product-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search laptops, servers, CCTV, UPS..."
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="catalogue-filters">
              <span className="catalogue-filters__label" id="catalogue-category-label">
                Filter by category
              </span>
              <div
                className="catalogue-filters__list"
                role="group"
                aria-labelledby="catalogue-category-label"
              >
                {productCategories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      className={active ? "filter-chip is-active" : "filter-chip"}
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="catalogue-results" role="status" aria-live="polite">
            Showing {filteredProducts.length} of {products.length} product categories
            {selectedCategory !== "All categories" ? ` in ${selectedCategory}` : ""}
            {query.trim() ? ` matching "${query.trim()}"` : ""}.
          </p>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="catalogue-empty">
              <PackageSearch size={36} aria-hidden="true" />
              <h2>No matching product categories</h2>
              <p>
                Try a different keyword or reset your category filter to view all{" "}
                {products.length} supported equipment categories.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="button button--outline"
                  onClick={() => {
                    setSelectedCategory("All categories");
                    setQuery("");
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

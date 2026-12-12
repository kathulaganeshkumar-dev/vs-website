import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import { products } from "../data/products";

export default function ProductsPage() {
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
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

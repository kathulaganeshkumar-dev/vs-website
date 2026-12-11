import { Link } from "react-router";
import type { Product } from "../data/products";
import { productImage } from "../data/media";

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <Link
      className="product-card"
      to={`/contact?type=Product%20Enquiry&category=${encodeURIComponent(product.name)}&subject=${encodeURIComponent(`Product enquiry: ${product.name}`)}`}
      aria-label={`Enquire about ${product.name}`}
    >
      <div className="product-card__visual">
        <img src={productImage(product)} alt="" loading="lazy" />
      </div>
      <div className="product-card__content">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span className="text-link">Enquire about this product</span>
      </div>
    </Link>
  );
}


import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <img
                src={
                    product.image ||
                    "https://placehold.co/300x200?text=Product"
                }
                alt={product.name}
                className="product-image"
            />

            <div className="product-info">
                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <h4>₹{product.price}</h4>

                <p>Stock: {product.stock}</p>

                <div className="product-actions">
                    <Link to={`/products/${product._id}`}>
                        View Details
                    </Link>

                    <button
                        onClick={() => onAddToCart(product._id)}
                        disabled={product.stock === 0}
                    >
                        <ShoppingCart size={16} />
                        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;

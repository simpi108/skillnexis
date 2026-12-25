import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, token } = useAuth();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await API.get(`/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                alert("Unable to load product.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const addToCart = async () => {
        if (!user || !token) {
            navigate("/login");
            return;
        }

        try {
            await API.post(
                "/cart/add",
                { productId: product._id, quantity: 1 },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert("Product added to cart!");
        } catch (error) {
            alert(error.response?.data?.message || "Unable to add product.");
        }
    };

    if (loading) return <h2>Loading product...</h2>;
    if (!product) return <h2>Product not found.</h2>;

    return (
        <div className="product-details">
            <img
                src={product.image || "https://via.placeholder.com/300"}
                alt={product.name}
            />

            <div>
                <h1>{product.name}</h1>
                <p>{product.description}</p>
                <h2>₹{product.price}</h2>
                <p>Category: {product.category}</p>
                <p>Available Stock: {product.stock}</p>

                <button
                    onClick={addToCart}
                    disabled={product.stock === 0}
                >
                    {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </button>
            </div>
        </div>
    );
};

export default ProductDetails;
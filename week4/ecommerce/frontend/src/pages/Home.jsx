
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { user, token } = useAuth();
    const navigate = useNavigate();

    // Fetch products
    const fetchProducts = async () => {
        try {
            const response = await API.get("/products");
            setProducts(response.data);
        } catch (error) {
            setError("Failed to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Add product to cart
    const handleAddToCart = async (productId) => {
        if (!user || !token) {
            navigate("/login");
            return;
        }

        try {
            await API.post(
                "/cart/add",
                {
                    productId,
                    quantity: 1
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Product added to cart!");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to add product to cart"
            );
        }
    };

    return (
        <div className="home-page">
            <section className="hero">
                <h1>Welcome to ShopEase</h1>
                <p>Discover amazing products at great prices.</p>
            </section>

            <section className="products-section">
                <h2>Our Products</h2>

                {loading && <p>Loading products...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && products.length === 0 && (
                    <p>No products available.</p>
                )}

                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                            onAddToCart={handleAddToCart}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;

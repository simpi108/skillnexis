import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const response = await API.get("/cart", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setCart(response.data);
        } catch (error) {
            alert("Unable to load cart.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        fetchCart();
    }, [token]);

    const removeItem = async (productId) => {
        try {
            await API.delete(`/cart/remove/${productId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            fetchCart();
        } catch (error) {
            alert("Unable to remove item.");
        }
    };

    if (loading) return <h2>Loading cart...</h2>;

    const items = cart?.items || [];

    const total = items.reduce(
        (sum, item) =>
            sum + item.product.price * item.quantity,
        0
    );

    return (
        <div className="cart-page">
            <h1>Shopping Cart</h1>

            {items.length === 0 ? (
                <h3>Your cart is empty.</h3>
            ) : (
                <>
                    {items.map((item) => (
                        <div className="cart-item" key={item.product._id}>
                            <h3>{item.product.name}</h3>

                            <p>Price: ₹{item.product.price}</p>
                            <p>Quantity: {item.quantity}</p>

                            <p>
                                Subtotal: ₹
                                {item.product.price * item.quantity}
                            </p>

                            <button
                                onClick={() =>
                                    removeItem(item.product._id)
                                }
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <h2>Total: ₹{total}</h2>

                    <button onClick={() => navigate("/checkout")}>
                        Proceed to Checkout
                    </button>
                </>
            )}
        </div>
    );
};

export default Cart;
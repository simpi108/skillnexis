import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const Checkout = () => {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [shippingAddress, setShippingAddress] = useState("");
    const [loading, setLoading] = useState(false);

    const placeOrder = async (e) => {
        e.preventDefault();

        if (!shippingAddress.trim()) {
            alert("Please enter your shipping address.");
            return;
        }

        try {
            setLoading(true);

            await API.post(
                "/orders",
                { shippingAddress },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Order placed successfully!");
            navigate("/orders");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to place order."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>

            <form onSubmit={placeOrder}>
                <label>Shipping Address</label>

                <textarea
                    value={shippingAddress}
                    onChange={(e) =>
                        setShippingAddress(e.target.value)
                    }
                    placeholder="Enter your complete delivery address"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Placing Order..." : "Place Order"}
                </button>
            </form>
        </div>
    );
};

export default Checkout;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const Orders = () => {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await API.get("/orders/myorders", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setOrders(response.data);
            } catch (error) {
                alert("Unable to load your orders.");
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [token, navigate]);

    if (loading) return <h2>Loading orders...</h2>;

    return (
        <div className="orders-page">
            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <h3>You have not placed any orders yet.</h3>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order._id}>
                        <h3>Order ID: {order._id}</h3>

                        <p>Total Amount: ₹{order.totalAmount}</p>
                        <p>Status: {order.status}</p>
                        <p>Shipping Address: {order.shippingAddress}</p>

                        <h4>Items:</h4>

                        {order.items.map((item, index) => (
                            <p key={item._id || index}>
                                {item.product?.name || "Product"} -
                                Quantity: {item.quantity} -
                                Price: ₹{item.price}
                            </p>
                        ))}

                        <small>
                            Ordered on:{" "}
                            {new Date(order.createdAt).toLocaleDateString()}
                        </small>
                    </div>
                ))
            )}
        </div>
    );
};

export default Orders;
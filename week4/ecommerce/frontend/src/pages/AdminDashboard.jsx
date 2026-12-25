import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
    const { token } = useAuth();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: ""
    });

    const fetchProducts = async () => {
        try {
            const response = await API.get("/products");
            setProducts(response.data);
        } catch (error) {
            alert("Unable to load products.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/products", {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock)
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Product added successfully!");

            setFormData({
                name: "",
                description: "",
                price: "",
                image: "",
                category: "",
                stock: ""
            });

            fetchProducts();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to add product."
            );
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            await API.delete(`/products/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Product deleted successfully!");
            fetchProducts();
        } catch (error) {
            alert("Unable to delete product.");
        }
    };

    if (loading) return <h2>Loading dashboard...</h2>;

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>

            <h2>Add New Product</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Product Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <input
                    name="price"
                    type="number"
                    placeholder="Price"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    required
                />

                <input
                    name="image"
                    placeholder="Image URL"
                    value={formData.image}
                    onChange={handleChange}
                />

                <input
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />

                <input
                    name="stock"
                    type="number"
                    placeholder="Stock"
                    min="0"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Product</button>
            </form>

            <h2>Manage Products</h2>

            {products.map((product) => (
                <div className="admin-product" key={product._id}>
                    <h3>{product.name}</h3>
                    <p>Price: ₹{product.price}</p>
                    <p>Stock: {product.stock}</p>

                    <button onClick={() => deleteProduct(product._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default AdminDashboard;
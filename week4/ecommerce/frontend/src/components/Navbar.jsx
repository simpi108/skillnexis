
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                ShopEase
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>

                {user && (
                    <>
                        <Link to="/cart">
                            <ShoppingCart size={18} />
                            Cart
                        </Link>

                        <Link to="/orders">My Orders</Link>

                        {user.role === "admin" && (
                            <Link to="/admin">Admin</Link>
                        )}

                        <span className="nav-user">
                            <User size={18} />
                            {user.name}
                        </span>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </>
                )}

                {!user && (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

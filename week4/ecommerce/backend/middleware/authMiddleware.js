
const jwt = require("jsonwebtoken");

// Protect routes using JWT
const protect = (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            req.user = {
                id: decoded.id,
                role: decoded.role
            };

            next();

        } catch (error) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }
    } else {
        return res.status(401).json({
            message: "No token provided"
        });
    }
};

// Allow only admin users
const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        res.status(403).json({
            message: "Access denied. Admin only."
        });
    }
};

module.exports = { protect, adminOnly };

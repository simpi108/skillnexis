
const express = require("express");
const router = express.Router();

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getProductById);

// Admin: Add product
router.post("/", protect, adminOnly, createProduct);

// Admin: Update product
router.put("/:id", protect, adminOnly, updateProduct);

// Admin: Delete product
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;

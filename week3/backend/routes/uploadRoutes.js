
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadTaskImage
} = require("../controllers/uploadController");

// Upload task image
router.post(
    "/:id",
    protect,
    upload.single("image"),
    uploadTaskImage
);

module.exports = router;

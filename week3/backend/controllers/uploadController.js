
const Task = require("../models/Task");

// Upload image to a task
const uploadTaskImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.image = `/uploads/${req.file.filename}`;

        await task.save();

        res.status(200).json({
            message: "Image uploaded successfully",
            image: task.image,
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { uploadTaskImage };


const express = require("express");
const router = express.Router();

const Note = require("../models/Note");
const protect = require("../middleware/authMiddleware");

// Create Note
router.post("/", protect, async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.create({
            title,
            content,
            user: req.user._id
        });

        res.status(201).json({
            message: "Note created successfully",
            note
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Notes
router.get("/", protect, async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user._id
        });

        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Note
router.put("/:id", protect, async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        note.title = title ?? note.title;
        note.content = content ?? note.content;

        const updatedNote = await note.save();

        res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Note
router.delete("/:id", protect, async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;

const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");

// Get comments
router.get("/:postId", async (req, res) => {
    try {
        const comments = await Comment.find({
            postId: req.params.postId
        }).sort({ createdAt: -1 });

        res.json(comments);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong" });
    }
});

// Create comment
router.post("/:postId", async (req, res) => {
    try {
        const { content } = req.body;

        const comment = new Comment({
            postId: req.params.postId,
            content: content
        });

        const savedComment = await comment.save();

        res.status(201).json(savedComment);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong" });
    }
});

module.exports = router;
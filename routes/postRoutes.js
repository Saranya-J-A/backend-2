const express = require("express");
const router = express.Router();
const { getPosts, addPost, deletePost, updatePost } = require("../controllers/postController.js");
const validatePost = require("../middleware/validatePost");

router.get("/getPosts", getPosts);
router.post("/addPosts", validatePost, addPost);
router.delete("/delPosts/:id", deletePost);
router.patch("/post/:id", validatePost, updatePost);

module.exports = router;

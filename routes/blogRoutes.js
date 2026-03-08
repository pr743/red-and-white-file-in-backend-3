const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const isLoggedIn = require("../middleware/authMiddleware");
const commentController = require("../controllers/commentController");


router.get("/", blogController.getAllBlogs);

router.get("/blogs/:id", blogController.getBlog);

router.get("/create", isLoggedIn, blogController.createPage);
router.post("/create", isLoggedIn, blogController.createBlog);

router.get("/dashboard", isLoggedIn, blogController.dashboard);

router.get("/edit/:id", isLoggedIn, blogController.editPage);
router.post("/update/:id", isLoggedIn, blogController.updateBlog);

router.get("/delete/:id", isLoggedIn, blogController.deleteBlog);
router.post("/like/:id", isLoggedIn, blogController.likeBlog);

router.post("/comment/:id", isLoggedIn, commentController.addComment);

router.get("/comment/delete/:id", isLoggedIn, commentController.deleteComment);
module.exports = router;
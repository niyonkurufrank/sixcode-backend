const express = require("express");
const router = express.Router();
const c = require("../controllers/blogController");
const validateBlog = require("../middleware/validateBlog");

router.get("/", c.getAllBlogs);
router.get("/:id", c.getBlogById);
router.post("/", validateBlog, c.createBlog);
router.put("/:id", validateBlog, c.updateBlog);
router.delete("/:id", c.deleteBlog);

module.exports = router;
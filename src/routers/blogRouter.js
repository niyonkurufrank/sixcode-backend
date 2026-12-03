const express = require("express");
const router = express.Router();
const c = require("../controllers/blogController");
const validateBlog = require("../middleware/validateBlog");
const requireAuth = require("../middleware/requireAuth");

router.get("/", c.getAllBlogs);
router.get("/:id", c.getBlogById);
router.post("/", requireAuth, validateBlog, c.createBlog);
router.put("/:id", requireAuth, validateBlog, c.updateBlog);
router.delete("/:id", requireAuth, c.deleteBlog);

module.exports = router;
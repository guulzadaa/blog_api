const express = require("express");
const router = express.Router();
const c = require("../controllers/blogController");

router.post("/", c.createBlog);
router.get("/", c.getBlogs);
router.get("/:id", c.getBlogById);
router.put("/:id", c.updateBlog);
router.delete("/:id", c.deleteBlog);

module.exports = router;

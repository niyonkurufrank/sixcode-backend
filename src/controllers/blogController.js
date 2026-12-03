const model = require("../models/blogModel");

async function getAllBlogs(req, res, next) {
  try {
    const data = await model.getAll(req.query.search);
    res.json({ success: true, message: "Blogs fetched", data });
  } catch (error) {
    next(error);
  }
}

async function getBlogById(req, res, next) {
  try {
    const data = await model.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Not found", data: null });
    }
    res.json({ success: true, message: "Blog fetched", data });
  } catch (error) {
    next(error);
  }
}

async function createBlog(req, res, next) {
  try {
    const { title, description, image_url } = req.body;
    const data = await model.create({
      title,
      description,
      image_url,
      author_id: req.user.id
    });
    res.status(201).json({ success: true, message: "Blog created", data });
  } catch (error) {
    next(error);
  }
}

async function updateBlog(req, res, next) {
  try {
    const { title, description, image_url } = req.body;
    const data = await model.update(req.params.id, title, description, image_url);
    if (!data) {
      return res.status(404).json({ success: false, message: "Not found", data: null });
    }
    res.json({ success: true, message: "Blog updated", data });
  } catch (error) {
    next(error);
  }
}

async function deleteBlog(req, res, next) {
  try {
    const data = await model.remove(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Not found", data: null });
    }
    res.json({ success: true, message: "Blog deleted", data });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
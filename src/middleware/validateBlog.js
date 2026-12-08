function validateBlog(req, res, next) {
  const { title, description } = req.body;
  if (!title)
    return res.status(400).json({
    success: false, 
    message: "Title is required", 
    data: null 
  });
  if (title.length > 150) 
    return res.status(400).json({
    success: false, 
    message: "Title max 150", 
    data: null 
  });
  if (!description) 
    return res.status(400).json({
    success: false, 
    message: "Description is required", 
    data: null 
  });
  next();
}
module.exports = validateBlog;
const Blog = require("../models/blog.model");

exports.uploadBlog = async (req, res) => {
  const { title, desc, content } = req.body;

  const blog = new Blog({
    title,
    desc,
    content,
    image: req.file.filename
  });

  await blog.save();

  res.json({ success: true });
};

exports.getBlogs = async (req, res) => {
  const blogs = await Blog.find().sort({ date: -1 });
  res.json({ success: true, blogs });
};

exports.getBlog = async (req, res) => {
  const { blogId } = req.body;

  const blog = await Blog.findById(blogId);

  res.json({ success: true, blog });
};
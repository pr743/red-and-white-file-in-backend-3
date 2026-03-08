const Blog = require("../models/Blog");
const mongoose = require("mongoose");

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author");

    res.render("blogs/index", { blogs });
  } catch (error) {
    console.log(error);
    res.send("Error loading blogs");
  }
};

exports.getBlog = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.redirect("/");
    }

    const blog = await Blog.findById(req.params.id).populate("author").populate({
      path:"comments",
      populate:{
       path:"author" 
      }
    });

    if (!blog) {
      return res.redirect("/");
    }

    res.render("blogs/single", { blog });
  } catch (error) {
    console.log(error);
    res.send("Error loading blog");
  }
};

exports.createPage = (req, res) => {
  try {
    res.render("blogs/create");
  } catch (error) {
    console.log(error);
    res.send("Error loading page");
  }
};

exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    await Blog.create({
      title,
      content,
      author: req.session.userId,
      likes: 0,
    });

    res.redirect("/dashboard");
  } catch (error) {
    console.log(error);
    res.send("Error creating blog");
  }
};

exports.dashboard = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.session.userId });

    res.render("dashboard", { blogs });
  } catch (error) {
    console.log(error);
    res.send("Dashboard error");
  }
};

exports.editPage = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.redirect("/dashboard");
    }

    res.render("blogs/edit", { blog });
  } catch (error) {
    console.log(error);
    res.send("Error loading edit page");
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    await Blog.findByIdAndUpdate(req.params.id, {
      title,
      content,
    });

    res.redirect("/dashboard");
  } catch (error) {
    console.log(error);
    res.send("Error updating blog");
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);

    res.redirect("/dashboard");
  } catch (error) {
    console.log(error);
    res.send("Error deleting blog");
  }
};

exports.likeBlog = async (req, res) => {
  try {

    const blog = await  Blog.findById(req.params.id);

    const userId = req.session.userId;


    if(blog.likedBy.includes(userId)){
      return res.json({
        status:"already",
        likes:blog.likes
      });

    }

    blog.likes +=1;
    blog.likedBy.push(userId);

    await blog.save();

    res.json({
      status:"liked",
      likes:blog.likes
    });
 
  } catch (error) {
    console.log(error);
    res.send("Error liking blog");
  }
};

const Comment = require("../models/Comment");
const Blog = require("../models/Blog");

exports.addComment = async (req, res) => {
  try {
    const userId = req.session.userId;

    if (!userId) {
      return res.redirect("/login");
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.redirect("/");
    }

    const comment = new Comment({
      text: req.body.comment,
      author: userId,
      blog: blog._id,
    });

    await comment.save();

    blog.comments.push(comment._id);
    await blog.save();

    res.redirect("/blogs/" + blog._id);
  } catch (error) {
    console.log(error);
    res.redirect("/");  
  }
};

exports.deleteComment = async (req, res) => {
  try {

    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.redirect("/");
    }

    
    if (comment.author.toString() !== req.session.userId) {
      return res.redirect("/");
    }

   
    await Blog.findByIdAndUpdate(
      comment.blog,
      { $pull: { comments: comment._id } }
    );

    
    await Comment.findByIdAndDelete(req.params.id);

    res.redirect("/blogs/" + comment.blog);

  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
};
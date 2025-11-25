const Post = require("../models/Post");

exports.feed = async (req, res) => {
    const posts = await Post.find().populate("owner").sort({ createdAt: -1 });
    res.render("index", { posts, user: req.session.user });
};

exports.createPost = async (req, res) => {
    await Post.create({
        owner: req.session.user._id,
        message: req.body.message
    });
    res.redirect("/posts");
};

exports.singlePost = async (req, res) => {
    const post = await Post.findById(req.params.id).populate("owner");
    res.render("postDetails", { post });
};

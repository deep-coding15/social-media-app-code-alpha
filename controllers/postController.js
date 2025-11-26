const PostService = require('../services/postService');

exports.feed = async (req, res) => {
    const posts = await PostService.findAllPostsWithDetails();
    //(await posts).sort({ createdAt: -1 });
    console.log('posts:', posts);
    res.render("feed", { posts, user: req.session.user, title: "feed" });
};

exports.createPost = async (req, res) => {
    await Post.create({
        owner: req.session.user._id,
        message: req.body.message
    });
    res.redirect("/posts");
};

exports.singlePost = async (req, res) => {
    const post = await Post.findById(req.params.id).populate("owner").populate("attach");
    res.render("postDetails", { post });
};

exports.updatePost = async (req, res) => {
    const updated = await Pos
}
const User = require("../models/User");
const Post = require("../models/Post");

exports.profile = async (req, res) => {
    const user = await User.findById(req.params.id);
    const posts = await Post.find({ owner: user._id });
    res.render("profile", { user, posts });
};

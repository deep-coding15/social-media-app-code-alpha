const User = require("../models/User");
const Post = require("../models/Post");
const Follow = require('../models/Follow');
const UserService = require('../services/userService');

exports.profile = async (req, res) => {
    const user = await User.findById(req.params.id);
    const posts = await Post.find({ owner: user._id });
    res.render("profile", { user, posts });
};

exports.toggleFollow = async (req, res) => {
    try {
        const follower = req.body.userId;
        const following = req.body.targetId;

        // Empêcher de se suivre soi-même
        if (follower === following) {
            return res.status(400).json({ message: "Vous ne pouvez pas vous suivre vous-même." });
        }

        // Vérifier si la relation existe déjà
        const existing = await Follow.findOne({ follower, following });

        // Si existe => UNFOLLOW
        if (existing) {
            await Follow.deleteOne({ _id: existing._id });
            
            return res.status(201).json({
                status: "unfollowed",
                message: "Désabonnement effectué.",
                follower,
                following
            });
        }

        // Sinon => FOLLOW
        const follow = await Follow.create({ follower, following });
        if (!follow) {
            return res.status(500).json({ "message": "Erreur serveur follow..." });    
        }
        return res.status(201).json({
            status: "followed",
            message: "Abonnement effectué.",
            follow
        });        
    }
    catch (e) {
        console.error(e);
        res.status(500).json({"message": "Erreur serveur..."})
    }
}
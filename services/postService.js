const Post = require('../models/Post');
const User = require('../models/User');
const Comment = require('../models/Comment');
const Attach = require('../models/Attach');
const Like = require('../models/Like');

class PostService {
    static async createPost(data) {
        return await Post.create(data);
    }

    static async findOnePost(id) {
        return await Post.findById(id);
    }

    static async findAllPosts() {
        return await Post.find();
    }

    static async findAllPostsWithDetails() {
        return await Post.find()
            .populate('owner')
            .populate({
                path: "comments",
                populate: {
                    path: "author",
                    select: "firstname lastname"                    
                }
            })
            .populate("likes")
            .populate('attachs');
    }

    static async updatePost(id, data) {
        return await Post.findByIdAndUpdate(id, data, { new: true }).lean();// transforme le doc en objet json pur serialisable
    }

    static async deletedPost(id) {
        return await Post.findByIdAndDelete(id);
    }

    static async createLike(data) {
        return await Like.create(data);
    }
}

module.exports = PostService;
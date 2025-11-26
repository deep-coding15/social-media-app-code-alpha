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

    static async findAllPosts(){
        return await Post.find();
    }

    static async findAllPostsWithDetails(){
        return await Post.find().populate('owner').populate('attachs').populate("comments").populate("likes");
    }

    static async updatePost(id, data) {
        return await Post.findByIdAndUpdate(id, data, { new: true });
    }

    static async deletedPost(id) {
        return await Post.findByIdAndDelete(id);
    }
}

module.exports = PostService;
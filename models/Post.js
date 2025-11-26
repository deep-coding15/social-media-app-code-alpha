const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    message: {type: String, required: true},
    comments: [
        { type: mongoose.Schema.Types.ObjectId, ref: 'Comment'}
    ],
    likes: [
        { type: mongoose.Schema.Types.ObjectId, ref: 'Like'}
    ],
    attachs: [
        { type: mongoose.Schema.Types.ObjectId, ref: 'Attach'}
    ],
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);

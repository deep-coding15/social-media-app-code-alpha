const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    message: String,
    attach: { type: mongoose.Schema.Types.ObjectId, ref: 'Attach'},
    comment: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment'},
    like: { type: mongoose.Schema.Types.ObjectId, ref: 'Like'},
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);

const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    message: String
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);

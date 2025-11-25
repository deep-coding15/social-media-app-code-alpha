const mongoose = require("mongoose");

const attachSchema = new mongoose.Schema({
    name: String,
    fileURL: String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    post: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    deletedAt: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model("Attach", attachSchema);

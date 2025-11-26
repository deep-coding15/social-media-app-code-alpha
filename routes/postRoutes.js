const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middleware/authMiddleware");

//router.get("/", authMiddleware, postController.feed);
router.get("/", postController.feed);
router.post("/", authMiddleware, postController.createPost);
router.get("/:id", authMiddleware, postController.singlePost);

module.exports = router;

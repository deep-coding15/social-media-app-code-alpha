const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middleware/authMiddleware");
const multer = require('multer');

const upload = multer({ storage: multer.memoryStorage(), dest: '/uploads' });

//router.get("/", authMiddleware, postController.feed);
router.get("/", postController.feed);
router.get("/create", (req, res) => res.render('posts/create', { title: "SocialApp - Créer une publication" }));
router.post("/create", upload.any(), postController.createPost);
router.post('/like', postController.likes);
router.post('/comment/add', postController.addComment);

/* router.post('/create', upload.any(), (req, res) => {
  console.log("BODY:", req.body);  // -> { owner: 'xxx', message: 'yyy' }
  console.log("FILES:", req.files); // -> fichiers
  postController.createPost;
}); */

//router.post("/", authMiddleware, postController.createPost);
//router.get("/:id", authMiddleware, postController.singlePost);

module.exports = router;

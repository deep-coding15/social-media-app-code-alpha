const PostService = require('../services/postService');

exports.feed = async (req, res) => {
    //console.log('passport session:', req.session.passport);
    //console.log('user:', req.user);
    const posts = await PostService.findAllPostsWithDetails();
    //(await posts).sort({ createdAt: -1 });
    //console.log('posts:', posts);
    res.render("posts/feed", { posts, title: "feed" });
};

exports.createPost = async (req, res) => {
    try {
        console.log("Texte : ", req.body);
        console.log("Fichiers : ", req.files);
        //res.json({ ok: true });
        const postData = {
            owner: req.body.owner,
            message: req.body.message,
            // Utilisez req.files si vous gérez des uploads réels:
            attachs: [
                req.files && req.files.image ? req.files.image[0].path : null,
                req.files && req.files.video ? req.files.video[0].path : null
            ]
        };

        const post = await PostService.createPost(postData);

        /* const post = await PostService.createPost({
            owner: req.body.owner,
            message: req.body.message,
            image: req.body.image,
            video: req.body.video
        }); */

        if (post) {
            req.flash('success', "Post crée avec succès.");
            res.redirect('/posts');
        }
        else {
            req.flash("error", "Erreur lors de la création du post.")
            res.redirect("/posts/create");
        }
    } catch (error) {
        console.error("Erreur fatale :", error); // Lisez ceci dans votre console !
        res.redirect("/error-page"); // Redirigez ici en cas d'erreur système
    }
};

exports.singlePost = async (req, res) => {
    const post = await PostService.findOnePost(req.params.id)
        .populate("owner").populate("attachments")
        .populate("comments").populate('likes');

    res.render("postDetails", { post });
};

exports.updatePost = async (req, res) => {
    const updated = await PostService.updatePost(req.body.id, req.body.data);

    if (updated)
        req.flash('success', "Post mis à jour avec succès.");
    else
        req.flash("error", "Erreur lors de la mise à jour du post.")
    res.redirect("/posts");
}
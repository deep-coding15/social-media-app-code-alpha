const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const passport = require('../middleware/passport-config');

/* router.get("/login", passport.authenticate('local', {
    successRedirect: "/dashboard",
    failureRedirect: "/login",
    failureFlash: true
})); */
router.get('/', (req, res) => res.redirect('/auth/login'));
router.get('/login', (req, res) => res.render('login', {title: "Connexion - SocialApp"}));
router.get("/register", (req, res) => res.render('register'));
router.post('/login',
    passport.authenticate('local', 
    { 
        successRedirect: "/posts",
        failureRedirect: '/auth/login', 
        failureFlash: true 
    })
);

router.post("/register", authController.register);
router.get("/logout", authController.logout);
module.exports = router;

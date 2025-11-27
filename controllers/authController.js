const bcrypt = require('bcrypt');
//const User = require('../models/User');
const UserService = require('../services/userService');

exports.showLogin = (req, res) => {
    res.render("login");
};

exports.showRegister = (req, res) => {
    res.render("register");
};

/* exports.login = (req, res) => {
    req.session.user = user;  // user vient de Mongo (mongoose)
    res.redirect("/posts");
}; */

exports.register = async (req, res) => {
    const {
        firstname, lastname, username, email,
        password, confirmPassword, birthdate,
        location, bio
    } = req.body;

    console.log(req.body);

    try {
        // 1. Vérification des champs obligatoires
        if(!firstname || !lastname || !username || !email || 
            !password || !confirmPassword
        ) {
            req.flash("error", "Veuillez remplir tous les champs obligatoires.");
            return res.redirect('/auth/register');
        }

        // Verifier mot de passe
        if(password != confirmPassword){
            req.flash("error", "les mots de passe ne correspondent pas.");
            return res.redirect('/auth/register');
        }

        // 2. Verifier si email et username exists
        const emailExists = await UserService.findOne({email});
        if(emailExists){
            req.flash('error', "Cet email est déjà utilisé.")
            return res.redirect("/auth/register");
        }

        const usernameExists = await UserService.findOne({username});
        if(usernameExists){
            req.flash('error', "Ce username existe déjà.");
            return res.redirect('/auth/register');
        }

        // 3. Hasher le password avec bcrypt
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Créer l'utilisateur
        //const user = new User({
        const user = await UserService.createUser({
            firstname, 
            lastname, 
            username,
            email, 
            password: hashedPassword,
            birthdate: birthdate || null,
            location: location || '',
            bio: bio || ""
        });
        //await user.save();

        // 5. Connexion automatique apres register
        req.login(user, (error) => {
            if(error) {
                req.flash("error", "Votre compte est crée mais la connexion automatique a échoué.");
                return res.redirect('/auth/login');
            }
            
            return res.redirect('/user/profile', {title: 'Profile'});
        });
    } catch(error) {
        console.log(error);
        req.flash("error", "Une erreur est survenue lors de l'inscription.");
        return res.redirect('/auth/register');
    }
    //res.redirect("/login");
};


exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.session.destroy(() => {
            res.redirect('/auth/login');
        });
    });
};

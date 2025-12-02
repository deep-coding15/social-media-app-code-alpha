const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const User = require('../services/userService');

router.get('/', async (req, res) => {
    const users = await User.getAllUsers();
    //res.json({users});
    res.render('users/discover', {
        title: 'Discover', 
        users
    });
});

router.get('/discover', async (req, res) => {
    //const currentUserId = req.body.userId;
    const usersWithStatus = await User.getAllUsersForDiscover(req.user._id);
    res.render('users/discover', {
        title: 'Discover', 
        usersWithStatus
    });
});

router.post('/follower/add', userController.toggleFollow);

router.get('/profile/:id', (req, res) => res.render('users/profile', {title: 'Profile'}));
router.get("/:id", authMiddleware, userController.profile);

module.exports = router;

/* yBBzqFmkRQ9kTEv1
tsafackmerveillem_db_user */

/* fPQB5O1dzhXyySwJ
applications user1 */
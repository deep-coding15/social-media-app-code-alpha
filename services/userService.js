const User = require("../models/User");
const Follow = require("../models/Follow");

class UserService {
    static async createUser(data) {
        return await User.create(data);
    }

    static async getAllUsers() {
        return await User.find();
    }

    static async getAllUsersForDiscover(currentUserId) {
        
        // 1) Récupérer les relations follow de l'utilisateur connecté
        const existingFollows = await Follow.find({ follower: currentUserId })
            .select("following"); // uniquement l'id

        const followingIds = existingFollows.map(f => f.following.toString());

        // 2) Récupérer tous les utilisateurs SAUF toi
        const users = await User.find({
            _id: { $ne: currentUserId }
        }).select("firstname lastname avatar description");

        // 3) Ajouter isFollowing pour chaque user
        const usersWithStatus = users.map(u => ({
            ...u.toObject(),
            isFollowing: followingIds.includes(u._id.toString())
        }));

        return usersWithStatus;
    }

    static async getAllUsersForDiscovers() {
        const users = await User.find();
        const follows = await Follow.find()
            .populate({
                path: "follower",
                select: "firstname lastname"
            })
            .populate({
                path: "following",
                select: "firstname lastname"
            });
        return { users, follows }
    }

    static async getUserById(id) {
        return await User.findById(id);
    }

    static async findOne(params) {
        return await User.findOne(params);
    }

    static async updateUser(id, data) {
        return await User.findByIdAndUpdate(id, data, { new: true });
    }

    static async deleteUser(id) {
        return await User.findByIdAndDelete(id);
    }

    static async followUser(userId, targetId) {
        const follow = await Follow.create(userId, targetId);
        const user = await User.findById(userId);
        if (!user.follows.includes(follow._id)) {
            user.follows.push(follow._id);
            await user.save();
        }
        return user;
    }

    static async following(userId) {
        const user = User.findById(userId);
        //return user.fo
    }
}

module.exports = UserService;

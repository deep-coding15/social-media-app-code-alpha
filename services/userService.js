const User = require("../models/User");

class UserService {
    static async createUser(data) {
        return await User.create(data);
    }

    static async getAllUsers() {
        return await User.find();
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
        const user = await User.findById(userId);
        if (!user.following.includes(targetId)) {
            user.following.push(targetId);
            await user.save();
        }
        return user;
    }
}

module.exports = UserService;

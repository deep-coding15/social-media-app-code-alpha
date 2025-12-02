const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    username: {type: String, unique: true},
    avatar: {type: String},
    description: String,
    email: {'type': 'String', unique: true},
    password: String, //bcrypt hashed password
    birthdate: Date,
    location: String,
    bio: String,
    gender: { type: String, enum: ["male", "female", "other"], default: "other" },
    photoURL: String,
    status: { type: String, enum: ["active", "inactive", "blocked"], default: "active" },
    dateSouscription: { type: Date, default: Date.now }
}, { timestamps: true });


// Vérifier mot de passe
userSchema.methods.verifyPassword = function (password) {
  return bcrypt.compare(password, this.password);
};

userSchema.method.createAvatar = function(firstname, lastname) {
  if(!lastname && !firstname){
    this.avatar = 'U';
    return;
  } 
  this.avatar = firstname[0] + lastname[0];
}
module.exports = mongoose.model("User", userSchema);

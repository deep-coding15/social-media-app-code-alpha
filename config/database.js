const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect('mongodb+srv://user1:fPQB5O1dzhXyySwJ@internships.y8f7os1.mongodb.net/social-media-code-alpha?appName=internships');
        //await mongoose.connect('mongodb://127.0.0.1:27017/ecommerce_codealpha');
        console.log('✅ MongoDB Connected Successfully');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    }
    catch(error) {
        console.error('❌ MongoDB connection error:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
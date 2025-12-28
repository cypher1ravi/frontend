const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    name: String,
    taglines: [String],
    bio: String,
    cvLink: String,
    socialLinks: {
        linkedin: String,
        github: String,
        twitter: String,
        email: String,
    },
    heroImage: String,
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);

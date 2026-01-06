const mongoose = require('mongoose');

const ConstellationSchema = new mongoose.Schema({
    hawaiian_name: { type: String, required: true },
    english_name: String,
    meaning: String,
    mythology: String,
    stars_description: String,
    navigation_use: String,
    best_viewing_months: String,
    image_url: String,
    pronunciation_audio_url: String,
}, { timestamps: true });

ConstellationSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

ConstellationSchema.set('toJSON', {
    virtuals: true,
    transform: (doc, ret) => {
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('Constellation', ConstellationSchema);

const mongoose = require('mongoose');

const PlanetSchema = new mongoose.Schema({
    hawaiian_name: { type: String, required: true },
    english_name: String,
    meaning: String,
    description: String,
    mythology: String,
    image_url: String,
    pronunciation_audio_url: String,
    type: { type: String, enum: ['planet', 'dwarf_planet'], default: 'planet' }
}, { timestamps: true });

PlanetSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

PlanetSchema.set('toJSON', {
    virtuals: true,
    transform: (doc, ret) => {
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('Planet', PlanetSchema);

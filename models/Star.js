const mongoose = require('mongoose');

const StarSchema = new mongoose.Schema({
  hawaiian_name: { type: String, required: true },
  english_name: String,
  constellation: String,
  meaning: String,
  brightness: Number,
}, { timestamps: true });

StarSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

StarSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Star', StarSchema);

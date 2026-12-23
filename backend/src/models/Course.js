const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    thumbnailUrl: { type: String },
    description: { type: String },
    priceOriginal: { type: Number, default: 0, min: 0 },
    priceSale: { type: Number, default: 0, min: 0 },
    categories: { type: [String], default: undefined },
    instructor: { type: String },
    externalLink: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', CourseSchema);

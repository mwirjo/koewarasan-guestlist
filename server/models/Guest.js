const mongoose = require('mongoose');

const guestSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    normalizedName: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['attending', 'not_attending', 'pending'],
      default: 'pending',
    },
    totalAttending: {
      type: Number,
      default: 1,
      min: 0,
    },
    familyMembers: {
      type: [String],
      default: [],
    },
    notes: {
      type: String,
      default: '',
      trim: true,
    },
    pinHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

function normalizeName(name) {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

guestSchema.statics.normalizeName = normalizeName;

module.exports = mongoose.model('Guest', guestSchema);

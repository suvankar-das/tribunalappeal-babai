const mongoose = require('mongoose');

const appealSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    appealId: { type: String, required: true, trim: true },
    dateOfAppeal: { type: Date, default: null },
    mobileNo: { type: String, required: true, trim: true },
    voterId: { type: String, default: '', trim: true },
    documents: { type: [String], default: [] }
  },
  { timestamps: true }
);

// Shape the JSON response to match what the React client expects
appealSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    if (ret.dateOfAppeal) {
      ret.dateOfAppeal = new Date(ret.dateOfAppeal).toISOString().split('T')[0];
    }
    return ret;
  }
});

module.exports = mongoose.model('Appeal', appealSchema);

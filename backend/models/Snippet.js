const mongoose = require('mongoose');

const snippetSchema = new mongoose.Schema({
  title: { type: String },
  code: { type: String },
  language: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Snippet', snippetSchema);

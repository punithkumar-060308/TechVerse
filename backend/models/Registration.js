const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  usn: {
    type: String,
    required: true,
  },

  branch: {
    type: String,
    required: true,
  },

  year: {
    type: String,
    required: true,
  },

  event: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model(
  "Registration",
  registrationSchema
);
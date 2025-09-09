const mongoose = require('mongoose');

const meetingSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    want: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    connectionUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    where: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const meeting = mongoose.model('meetings', meetingSchema);
module.exports = meeting;

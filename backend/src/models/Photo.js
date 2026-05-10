import mongoose from "mongoose";

// ================= REPLY SCHEMA =================
const replySchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
    trim: true,
  },

  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  date_time: {
    type: Date,
    default: Date.now,
  },
});

// ================= COMMENT SCHEMA =================
const commentSchema = new mongoose.Schema({
  comment: {
    type: String,
    required: true,
    trim: true,
  },

  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  date_time: {
    type: Date,
    default: Date.now,
  },

  // REPLIES
  replies: [replySchema],
});

// ================= PHOTO SCHEMA =================
const photoSchema = new mongoose.Schema({
  file_name: {
    type: String,
    required: true,
  },

  // CAPTION
  caption: {
    type: String,
    default: "",
  },

  date_time: {
    type: Date,
    default: Date.now,
  },

  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  // COMMENTS
  comments: [commentSchema],

  // LIKES
  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

const Photo = mongoose.model(
  "Photo",
  photoSchema
);

export default Photo;
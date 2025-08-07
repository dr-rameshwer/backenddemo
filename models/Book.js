import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({
  title: {
    type: String, // Field type is String
    required: true, // This field must be provided when creating a document
  },

  // 'author' field of type String
  author: {
    type: String,
    required: true,
  },

  // 'year' field of type Number
  year: {
    type: Number,
    required: false, // Optional (can be omitted), but you could also make it required
  },
});

export default mongoose.model("Book", BookSchema);

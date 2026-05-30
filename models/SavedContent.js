import mongoose from 'mongoose';

const savedContentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['idea', 'hook', 'script'],
      required: true,
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const SavedContent = mongoose.model('SavedContent', savedContentSchema);

export default SavedContent;

import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    description: {
      type: String,
      default: ''
    }
  },

  { timestamps: true}
);

const Resource = mongoose.model('Resource', resourceSchema);

export default Resource;
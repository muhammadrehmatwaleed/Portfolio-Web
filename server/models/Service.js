import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
    },
    features: {
      type: [String],
      default: [],
    },
    techStack: {
      type: [String],
      default: [],
    },
    priceTag: {
      type: String,
      default: '',
      trim: true,
    },
    icon: {
      type: String,
      default: 'Code2',
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const existingService = mongoose.models.Service;
if (existingService && !existingService.schema.path('techStack')) {
  delete mongoose.models.Service;
}

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);

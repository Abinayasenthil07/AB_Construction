import mongoose from 'mongoose'

const quoteSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    alternatePhone: { type: String, trim: true, default: '' },
    projectType: { type: String, required: true, trim: true },
    otherProjectType: { type: String, trim: true, default: '' },
    projectLocation: { type: String, trim: true, default: '' },
    siteArea: { type: String, trim: true, default: '' },
    estimatedBudget: { type: String, trim: true, default: '' },
    expectedStartDate: { type: Date },
    projectDescription: { type: String, required: true, trim: true },
    additionalRequirements: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['New', 'In Progress', 'Completed'],
      default: 'New',
    },
    notifications: {
      email: {
        status: { type: String, enum: ['pending', 'sent', 'failed', 'skipped'], default: 'pending' },
        sentAt: { type: Date },
        messageId: { type: String, default: '' },
        error: { type: String, default: '' },
      },
      whatsapp: {
        status: { type: String, enum: ['pending', 'sent', 'failed', 'skipped'], default: 'pending' },
        sentAt: { type: Date },
        messageId: { type: String, default: '' },
        error: { type: String, default: '' },
      },
    },
  },
  { timestamps: { createdAt: 'createdDate', updatedAt: false } },
)

export default mongoose.model('Quote', quoteSchema)

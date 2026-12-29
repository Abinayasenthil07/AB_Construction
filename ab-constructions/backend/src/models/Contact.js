import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    isRead: { type: Boolean, default: false },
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

export default mongoose.model('Contact', contactSchema)

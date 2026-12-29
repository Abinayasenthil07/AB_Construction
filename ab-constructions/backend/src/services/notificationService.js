import Contact from '../models/Contact.js'
import Quote from '../models/Quote.js'
import { sendEnquiryEmail } from './emailService.js'
import { sendWhatsAppNotification } from './whatsappService.js'

export function formatReferenceId(type, id) {
  const prefix = type === 'quote' ? 'QTE' : 'CNT'
  return `${prefix}-${String(id).slice(-6).toUpperCase()}`
}

export async function notifyEnquiry({ type, record }) {
  const Model = type === 'quote' ? Quote : Contact
  const referenceId = formatReferenceId(type, record._id)
  const existing = record.notifications || {}

  const emailPromise =
    existing.email?.status === 'sent'
      ? Promise.resolve(existing.email)
      : sendEnquiryEmail({ type, record, referenceId })

  const whatsappPromise =
    existing.whatsapp?.status === 'sent'
      ? Promise.resolve(existing.whatsapp)
      : sendWhatsAppNotification({ type, record, referenceId })

  const [emailOutcome, whatsappOutcome] = await Promise.allSettled([
    emailPromise,
    whatsappPromise,
  ])

  const emailResult =
    emailOutcome.status === 'fulfilled'
      ? emailOutcome.value
      : { status: 'failed', error: 'Unexpected email notification failure.' }

  const whatsappResult =
    whatsappOutcome.status === 'fulfilled'
      ? whatsappOutcome.value
      : { status: 'failed', error: 'Unexpected WhatsApp notification failure.' }

  try {
    await Model.findByIdAndUpdate(record._id, {
      $set: {
        'notifications.email': emailResult,
        'notifications.whatsapp': whatsappResult,
      },
    })
  } catch (error) {
    console.error(
      `Notification status update failed for ${referenceId}:`,
      error instanceof Error ? error.message : 'Unknown error',
    )
  }

  return {
    referenceId,
    email: emailResult,
    whatsapp: whatsappResult,
  }
}

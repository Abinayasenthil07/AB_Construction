function normalizePhoneDigits(value = '') {
  return String(value).replace(/\D/g, '')
}

function truncateText(value = '', maxLength = 160) {
  const clean = String(value).replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLength) return clean
  return `${clean.slice(0, maxLength - 1)}…`
}

export async function sendWhatsAppNotification({ type, record, referenceId }) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim()
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()
  const ownerNumber = normalizePhoneDigits(process.env.WHATSAPP_OWNER_NUMBER || '')
  const apiVersion = process.env.WHATSAPP_API_VERSION?.trim() || 'v21.0'
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim()
  const templateLanguage = process.env.WHATSAPP_TEMPLATE_LANGUAGE?.trim() || 'en_US'

  if (!accessToken || !phoneNumberId || !ownerNumber) {
    return {
      status: 'skipped',
      error:
        'WhatsApp notification not configured (set WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID, and WHATSAPP_OWNER_NUMBER).',
    }
  }

  const isQuote = type === 'quote'
  const customerName = isQuote ? record.customerName : record.name
  const enquiryType = isQuote
    ? `Quote Request (${
        record.projectType === 'Other' && record.otherProjectType
          ? record.otherProjectType
          : record.projectType
      })`
    : `Contact Enquiry (${record.subject})`
  const shortMessage = truncateText(
    isQuote ? record.projectDescription : record.message,
    160,
  )

  const bodyPayload = templateName
    ? {
        messaging_product: 'whatsapp',
        to: ownerNumber,
        type: 'template',
        template: {
          name: templateName,
          language: { code: templateLanguage },
          components: [
            {
              type: 'body',
              parameters: [
                { type: 'text', text: referenceId },
                { type: 'text', text: customerName },
                { type: 'text', text: record.phone },
                { type: 'text', text: `${enquiryType}: ${shortMessage}` },
              ],
            },
          ],
        },
      }
    : {
        messaging_product: 'whatsapp',
        to: ownerNumber,
        type: 'text',
        text: {
          preview_url: false,
          body: [
            `AB CONSTRUCTIONS - New ${isQuote ? 'Quote Request' : 'Contact Enquiry'}`,
            `Ref: ${referenceId}`,
            `Name: ${customerName}`,
            `Phone: ${record.phone}`,
            `Type: ${enquiryType}`,
            `Message: ${shortMessage}`,
          ].join('\n'),
        },
      }

  try {
    const response = await fetch(
      `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyPayload),
        signal: AbortSignal.timeout(10000),
      },
    )

    const result = await response.json().catch(() => null)
    if (!response.ok) {
      const apiError = result?.error?.message || `WhatsApp API returned HTTP ${response.status}`
      return {
        status: 'failed',
        error: apiError,
      }
    }

    return {
      status: 'sent',
      sentAt: new Date(),
      messageId: result?.messages?.[0]?.id || '',
      error: '',
    }
  } catch (error) {
    return {
      status: 'failed',
      error: error instanceof Error ? error.message : 'WhatsApp delivery request failed.',
    }
  }
}

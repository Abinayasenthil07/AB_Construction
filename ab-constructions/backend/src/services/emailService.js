import nodemailer from 'nodemailer'

let cachedTransporter = null
let cachedKey = ''

function getTransporter() {
  const user = process.env.GMAIL_USER?.trim()
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '')
  if (!user || !pass) return null

  const key = `${user}:${pass.length}`
  if (!cachedTransporter || cachedKey !== key) {
    cachedTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    })
    cachedKey = key
  }
  return cachedTransporter
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatDate(date) {
  return new Date(date || Date.now()).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function buildRowsHtml(rows) {
  return rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#6b7280;font-size:13px;font-weight:600;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#111827;font-size:14px;line-height:1.5;word-break:break-word;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join('')
}

function buildEmailHtml({ title, badge, referenceId, rows, messageLabel, messageBody, submittedAt }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f3f4f6;padding:20px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e5e7eb;">
          <tr>
            <td style="background-color:#111111;padding:22px 24px;border-bottom:4px solid #F5B82E;">
              <p style="margin:0;color:#F5B82E;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">${escapeHtml(badge)}</p>
              <h1 style="margin:8px 0 0;color:#ffffff;font-size:20px;line-height:1.3;">${escapeHtml(title)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 24px 8px;">
              <p style="margin:0 0 14px;font-size:13px;color:#4b5563;">
                Reference ID: <strong style="color:#111111;">${escapeHtml(referenceId)}</strong> &bull;
                Submitted: ${escapeHtml(formatDate(submittedAt))}
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #e5e7eb;border-collapse:collapse;">
                ${buildRowsHtml(rows)}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px 24px;">
              <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#6b7280;">${escapeHtml(messageLabel)}</p>
              <div style="padding:14px 16px;background-color:#f9fafb;border-left:4px solid #F5B82E;font-size:14px;line-height:1.65;color:#111827;white-space:pre-wrap;word-break:break-word;">${escapeHtml(messageBody)}</div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f9fafb;padding:14px 24px;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280;">
              AB CONSTRUCTIONS &mdash; Automated Enquiry Notification. Reply directly to respond to the customer.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildEmailText({ title, referenceId, rows, messageLabel, messageBody, submittedAt }) {
  const detailLines = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')
  return `${title}\nReference ID: ${referenceId}\nSubmitted: ${formatDate(submittedAt)}\n\n${detailLines}\n\n${messageLabel}:\n${messageBody}`
}

export async function sendEnquiryEmail({ type, record, referenceId }) {
  const transporter = getTransporter()
  const ownerEmail = (process.env.OWNER_EMAIL || process.env.GMAIL_USER || '').trim()
  const fromEmail = process.env.GMAIL_USER?.trim()

  if (!transporter || !ownerEmail || !fromEmail) {
    return {
      status: 'skipped',
      error: 'Gmail notification not configured (set GMAIL_USER, GMAIL_APP_PASSWORD, and OWNER_EMAIL).',
    }
  }

  const isQuote = type === 'quote'
  const projectLabel = isQuote
    ? record.projectType === 'Other' && record.otherProjectType
      ? `Other (${record.otherProjectType})`
      : record.projectType
    : ''

  const subject = isQuote
    ? `[AB Constructions] New Quote Request (${referenceId}) — ${projectLabel}`
    : `[AB Constructions] New Contact Enquiry (${referenceId}) — ${record.subject}`

  const rows = isQuote
    ? [
        ['Customer Name', record.customerName],
        ['Email', record.email],
        ['Phone', record.phone],
        ['Alternate Phone', record.alternatePhone],
        ['Project Type', projectLabel],
        ['Project Location', record.projectLocation],
        ['Site Area', record.siteArea],
        ['Estimated Budget', record.estimatedBudget],
        [
          'Expected Start Date',
          record.expectedStartDate ? new Date(record.expectedStartDate).toLocaleDateString('en-IN') : '',
        ],
        ['Additional Requirements', record.additionalRequirements],
      ]
    : [
        ['Customer Name', record.name],
        ['Email', record.email],
        ['Phone', record.phone],
        ['Subject', record.subject],
      ]

  const payload = {
    title: isQuote ? 'New Quote Request Received' : 'New Contact Enquiry Received',
    badge: isQuote ? 'AB CONSTRUCTIONS • QUOTE REQUEST' : 'AB CONSTRUCTIONS • CONTACT ENQUIRY',
    referenceId,
    rows,
    messageLabel: isQuote ? 'Project Description' : 'Customer Message',
    messageBody: isQuote ? record.projectDescription : record.message,
    submittedAt: record.createdDate,
  }

  try {
    const info = await transporter.sendMail({
      from: `"AB Constructions Website" <${fromEmail}>`,
      to: ownerEmail,
      replyTo: record.email,
      subject,
      text: buildEmailText(payload),
      html: buildEmailHtml(payload),
    })

    return {
      status: 'sent',
      sentAt: new Date(),
      messageId: info.messageId || '',
      error: '',
    }
  } catch (error) {
    return {
      status: 'failed',
      error: error instanceof Error ? error.message : 'Failed to send Gmail notification.',
    }
  }
}

// Validation and email body for the /contact form, shared by the browser and the
// server route so both give the same messages.
export type Inquiry = { name: string; email: string; company: string; message: string }
export type InquiryErrors = Partial<Record<keyof Inquiry, string>>
export const emptyInquiry: Inquiry = { name: '', email: '', company: '', message: '' }

const limits: Record<keyof Inquiry, number> = { name: 120, email: 254, company: 160, message: 4000 }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateInquiry(draft: Inquiry): { value: Inquiry; errors: InquiryErrors } {
  const value = Object.fromEntries(
    (Object.keys(limits) as (keyof Inquiry)[]).map((key) => [key, String(draft[key] ?? '').trim()]),
  ) as Inquiry
  const errors: InquiryErrors = {}
  for (const key of Object.keys(limits) as (keyof Inquiry)[]) {
    if (value[key].length > limits[key]) errors[key] = `Use ${limits[key]} characters or fewer.`
    if (key !== 'message' && /[\r\n\t]/.test(value[key])) errors[key] = 'Use a single line.'
  }
  if (!value.name) errors.name = 'Enter your name.'
  if (!value.email) errors.email = 'Enter your email address.'
  else if (!emailPattern.test(value.email)) errors.email = 'Enter a valid email address, like name@company.com.'
  if (!value.message) errors.message = 'Tell Gary what you are working on.'
  return { value, errors }
}

export function inquiryEmail(value: Inquiry) {
  return {
    subject: `Conversation request from ${value.name}${value.company ? `, ${value.company}` : ''}`,
    text: [
      `Name: ${value.name}`,
      `Email: ${value.email}`,
      `Company or organization: ${value.company || 'Not given'}`,
      '',
      value.message,
      '',
      'Sent from garymariner.com/contact. Reply to this email to answer directly.',
    ].join('\n'),
  }
}

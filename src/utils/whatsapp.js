// WhatsApp consultation helper for VizCore Digital Consultancy
export const WHATSAPP_NUMBER = "918270374293";
export const DISPLAY_PHONE = "+91 8270374293";
export const BUSINESS_LOCATION = "Tiruchirappalli (Trichy), Tamil Nadu, India";
export const INSTAGRAM_URL = "https://www.instagram.com/the.vizcore/";
export const INSTAGRAM_HANDLE = "@the.vizcore";

/**
 * Builds the official WhatsApp web/app link with a pre-filled, structured message
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

/**
 * Formats a project enquiry into a crisp, high-converting WhatsApp message
 */
export function formatEnquiryMessage({
  fullName,
  businessName,
  whatsapp,
  email,
  location,
  service,
  budget,
  projectDetails
}) {
  return `*NEW CONSULTATION REQUEST — VIZCORE*
────────────────────────
Client: ${fullName || 'Not specified'}
Business: ${businessName || 'Not specified'}
Location: ${location || 'Trichy, TN'}
WhatsApp: ${whatsapp || 'Not specified'}
Email: ${email || 'Not specified'}

Focus Area: ${service || 'Digital Consultancy'}
Estimated Budget: ${budget || 'To be discussed'}

Brief:
${projectDetails || 'I would like to schedule a digital consultancy call for my business.'}
────────────────────────
Sent via VizCore Digital Consultancy (@the.vizcore)`;
}

/**
 * Formats a quick package selection message
 */
export function formatPackageMessage(packageName, price) {
  return `*PACKAGE ENQUIRY — VIZCORE*
────────────────────────
Hello VizCore Team!
I am interested in the *${packageName}* (${price}).

Please share the onboarding schedule and next steps for my business.
────────────────────────
Sent via VizCore Website`;
}

/**
 * Formats a quick service quote message
 */
export function formatServiceQuoteMessage(serviceTitle) {
  return `*CONSULTATION QUOTE — VIZCORE*
────────────────────────
Hello VizCore Team!
I would like to request a strategy proposal for:
*${serviceTitle}*

Please share availability for a quick discovery call.
────────────────────────
Sent via VizCore Website`;
}

import twilio from "twilio";

const normalizeIndianMobile = (mobile) => {
  if (!mobile) return null;
  const digits = String(mobile).replace(/\D/g, "");

  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  if (digits.length === 13 && digits.startsWith("091")) return `+${digits.slice(1)}`;

  if (String(mobile).startsWith("+")) return String(mobile);
  return null;
};

const isPublicMediaBaseUrl = (baseUrl) => {
  try {
    const parsed = new URL(baseUrl);
    const host = parsed.hostname.toLowerCase();

    if (parsed.protocol !== "https:") return false;
    if (host === "localhost" || host === "127.0.0.1" || host === "::1") return false;

    if (/^10\./.test(host)) return false;
    if (/^192\.168\./.test(host)) return false;
    if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return false;

    return true;
  } catch {
    return false;
  }
};

export const sendInvoiceWhatsApp = async ({
  toMobile,
  creationName,
  invoiceNumber,
  fileName,
  pdfId,
  baseUrl,
}) => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromWhatsApp = process.env.TWILIO_WHATSAPP_FROM || "whatsapp:+919978809103";

  if (!accountSid || !authToken) {
    throw new Error("Twilio credentials are missing. Set TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN.");
  }

  const normalizedTo = normalizeIndianMobile(toMobile);
  if (!normalizedTo) {
    throw new Error("Invalid creation mobile number for WhatsApp.");
  }

  if (!baseUrl) {
    throw new Error("Public backend URL is missing. Set PUBLIC_BACKEND_URL.");
  }
  if (!isPublicMediaBaseUrl(baseUrl)) {
    throw new Error("PUBLIC_BACKEND_URL must be a public HTTPS URL (not localhost/private IP) for WhatsApp PDF sending.");
  }

  const cleanBaseUrl = baseUrl.replace(/\/+$/, "");
  const mediaUrl = `${cleanBaseUrl}/pdf/download/${encodeURIComponent(String(pdfId))}`;
  const client = twilio(accountSid, authToken);

  const message = await client.messages.create({
    from: fromWhatsApp,
    to: `whatsapp:${normalizedTo}`,
    body: `Invoice ${invoiceNumber} for ${creationName}.\nAttached: ${fileName}`,
    mediaUrl: [mediaUrl],
  });

  return {
    success: true,
    sid: message.sid,
    to: normalizedTo,
  };
};

import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

export const isEmailConfigured = () => Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

// Template variables: {{name}} {{email}} {{phone_number}} {{service}} {{message}} (+ optional {{appointment_date}})
export const sendEnquiry = async ({ name, email, phone, service, date, message }) => {
  if (!isEmailConfigured()) {
    throw new Error("EMAIL_NOT_CONFIGURED");
  }
  const fullMessage = date ? `Preferred date: ${date}\n\n${message || ""}`.trim() : message || "";
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      name,
      email,
      phone_number: phone,
      service: service || "General Enquiry",
      message: fullMessage,
      appointment_date: date || "Not specified",
    },
    { publicKey: PUBLIC_KEY }
  );
};

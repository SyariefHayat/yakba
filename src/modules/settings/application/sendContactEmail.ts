import "server-only";
import nodemailer from "nodemailer";
import { CONTACT_EMAIL } from "@/lib/constants";

type ContactMessage = {
  topic: string;
  name: string;
  email: string;
  message: string;
};

export async function sendContactEmail(contact: ContactMessage) {
  const password = process.env.GMAIL_APP_PASSWORD;
  if (!password) {
    throw new Error("Gmail SMTP is not configured.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: CONTACT_EMAIL,
      pass: password,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  await transporter.sendMail({
    from: `YAKBA Learning Center <${CONTACT_EMAIL}>`,
    to: CONTACT_EMAIL,
    replyTo: { name: contact.name, address: contact.email },
    subject: `Pesan Kontak YAKBA: ${contact.topic}`,
    text: [
      `Topik: ${contact.topic}`,
      `Nama: ${contact.name}`,
      `Email: ${contact.email}`,
      "",
      "Pesan:",
      contact.message,
    ].join("\n"),
  });
}

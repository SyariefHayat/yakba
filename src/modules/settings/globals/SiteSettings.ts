import type { Access, GlobalConfig } from "payload";

const authenticatedAdmin: Access = ({ req: { user } }) => Boolean(user);

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Pengaturan Situs",
  admin: {
    group: "Pengaturan",
  },
  access: {
    read: () => true,
    update: authenticatedAdmin,
  },
  fields: [
    {
      name: "whatsapp_number",
      type: "text",
      label: "Nomor WhatsApp",
      admin: {
        description: "Format internasional tanpa tanda +, contoh 6281234567890.",
      },
    },
    {
      name: "wa_template_lead",
      type: "textarea",
      label: "Template Pesan Pendaftaran",
      admin: {
        description: "Gunakan placeholder {nama} dan {target}.",
      },
    },
  ],
};

import type { Access, GlobalConfig } from "payload";

const authenticatedAdmin: Access = ({ req: { user } }) => Boolean(user);

export const PrivacySettings: GlobalConfig = {
  slug: "privacy-settings",
  label: "Kebijakan Privasi",
  admin: {
    group: "Privasi",
  },
  access: {
    read: () => true,
    update: authenticatedAdmin,
  },
  fields: [
    {
      name: "policy_content",
      type: "textarea",
      label: "Isi Kebijakan Privasi",
      admin: {
        description: "Jelaskan data orang tua/wali dan anak yang dikumpulkan, termasuk nama anak dan asal sekolah/daerah, tujuan penggunaan, masa retensi, dan cara meminta penghapusan.",
      },
    },
    {
      name: "deletion_contact_email",
      type: "email",
      label: "Email Permintaan Penghapusan Data",
    },
  ],
};

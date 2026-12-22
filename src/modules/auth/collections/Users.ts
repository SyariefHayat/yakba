import type { Access, CollectionConfig } from "payload";

const authenticatedAdmin: Access = ({ req: { user } }) => Boolean(user);

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    create: authenticatedAdmin,
    read: authenticatedAdmin,
    update: authenticatedAdmin,
    delete: authenticatedAdmin,
    unlock: authenticatedAdmin,
  },
  fields: [],
};

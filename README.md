This is the YAKBA Learning Center application built with Next.js and Payload CMS.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The public site starts in `src/app/(public)/`. Payload Admin Panel routes are in `src/app/(payload)/`.

## Payload local setup

1. Copy `.env.example` to `.env.local`.
2. Set `DATABASE_URL` to the development PostgreSQL connection string copied from **Supabase Dashboard → Connect → Session pooler** (port `5432`), and set `PAYLOAD_SECRET` to a generated secret. Keep both values out of Git. The direct database host (`db.<project-ref>.supabase.co`) can resolve to IPv6 and time out on IPv4-only networks; use the Session pooler string supplied by the dashboard instead of constructing its host or username manually.
3. Create a Payload migration with `npm run payload -- migrate:create` and apply it to the development database with `npm run payload -- migrate`.
4. Start the application with `npm run dev` and open `/admin/create-first-user` to provision the first local administrator.
5. Sign in at `/admin` and create the second administrator from the authenticated Admin Panel.

The first-user page is only for bootstrapping an empty database. Provision an operational administrator in an access-restricted environment before exposing a new operational database to public traffic.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

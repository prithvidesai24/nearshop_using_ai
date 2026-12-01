This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## MongoDB and email/password accounts

The app stores accounts, shops, inventory, orders, and plan requests in MongoDB using the official Node.js driver. NextAuth manages sessions and the existing email/password flow.

1. Run MongoDB locally or create a MongoDB Atlas cluster.
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI` to the connection URI. For local MongoDB, the example URI works with the default port; for Atlas, use the URI from the cluster's Connect dialog.
3. Optionally set `MONGODB_DB` to choose a database name (defaults to `nearshop`).
4. Set `AUTH_SECRET` to a long, random value (`npx auth secret`), `AUTH_URL` to the app URL, and `ADMIN_EMAILS` to the comma-separated admin allowlist.
5. Set `GEMINI_API_KEY` in `.env.local` to enable the inventory-grounded shop assistant. Keep the key server-side; do not put it in client code or commit it.

Keep `.env.local` out of source control. The MongoDB connection string is used only on the server and must not be exposed to browser code. Existing Firestore data is not copied automatically; migrate it separately if it needs to be retained.

Passwords are hashed with Node.js `scrypt` before storage. Admin accounts must use an email listed in `ADMIN_EMAILS`; choosing the customer or merchant account type does not grant admin access. Keep `.env.local` out of source control.

To reset or create an administrator account, run `npm run admin:reset` in an interactive terminal. Enter an email already listed in `ADMIN_EMAILS` and a new password; password input is masked. The command updates the account in MongoDB without printing credentials.
Login verifies the password hash stored in MongoDB; setting an `ADMIN_PASSWORD` environment variable does not reset an account.

## Dashboards

- Start/profile selection: `/`
- Customer: `/customer/dashboard`
- Merchant: `/merchant/dashboard`
- Admin: `/admin/dashboard`
- Sign in: `/login`

Merchants can edit their listing, map coordinates, WhatsApp phone number, UPI ID, and inventory from `/merchant/dashboard`. Customer discovery uses the browser location when allowed and shows shops within 10 km; if location access is unavailable, the map and search use Belagavi as the default center. Orders reserve available inventory and begin in `Held` status. The merchant must manually confirm receipt before an order is marked paid; payment links open the merchant's UPI app and are not verified automatically. WhatsApp checkout is available when the merchant has configured a phone number. Plan upgrades are requests reviewed by an administrator; the application does not currently collect subscription payments.

You can start editing the customer page in `components/CustomerDashboard.tsx`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

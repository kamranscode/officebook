# DeskFlow (OfficeBook)

A full-stack workspace, meeting room, and focus pod booking platform built with **Next.js 14**, **TypeScript**, **tRPC**, **Prisma**, **NextAuth.js**, **Stripe**, and **Tailwind CSS**.

Reserve communal desks, acoustic phone booths, and conference rooms in real time with support for both recurring monthly memberships and pay-as-you-go (FlexPay) bookings.

---

## Features

- **Real-Time Room & Time-Slot Booking** — Select a room, inspect live calendar availability, and book open slots with conflict prevention.
- **Monthly Memberships & Pay-As-You-Go** — Supports 4 subscription tiers (`Pro`, `+Conference`, `+Phone`, `Basic`) plus `FlexPay` for one-off room reservations.
- **Stripe Checkout, Billing Portal & Webhooks** — Seamless subscription upgrades/downgrades, self-service billing portal, resumable pending checkouts, and automatic refunds on eligible cancellations made more than 48 hours before start time.
- **OAuth Authentication** — Sign in with Google, GitHub, or Discord powered by NextAuth.js and the Prisma Adapter.
- **Type-Safe End-to-End API** — tRPC routers with Zod validation and Prisma ORM.
- **Responsive Modern UI** — Built with Tailwind CSS and DaisyUI, including a dashboard, booking wizard, and billing management view.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 14 (Pages Router), React 18, TypeScript 5 |
| API | tRPC v10, React Query, SuperJSON, Zod |
| Database & ORM | Prisma 5 (CockroachDB / PostgreSQL) |
| Authentication | NextAuth.js v4 (Google, GitHub, Discord) |
| Payments | Stripe API & Webhooks |
| Styling | Tailwind CSS 3, DaisyUI 4 |

---

## Project Structure

```text
├── prisma/
│   └── schema.prisma         # Database schema (User, Room, Booking, StripeEvent, etc.)
├── public/
│   └── static/               # Local images and icons
└── src/
    ├── components/           # UI components (Navbar, Footer, Booking, Calendar, Billing, Cards)
    ├── constants/
    │   ├── client/           # Site config, pricing cards, room & subscription metadata
    │   └── server/           # Server-side Stripe plan & product mappings
    ├── pages/
    │   ├── index.tsx         # Landing page
    │   ├── pricing.tsx       # Membership & FlexPay pricing
    │   ├── login.tsx         # OAuth sign-in page
    │   ├── account/          # Protected dashboard, booking, and billing pages
    │   └── api/              # NextAuth, tRPC, and Stripe webhook handlers
    ├── server/
    │   ├── api/              # tRPC context and routers (booking, stripe)
    │   ├── stripe/           # Stripe client and webhook handlers
    │   ├── auth.ts           # NextAuth configuration
    │   └── db.ts             # Prisma client singleton
    └── styles/               # Global Tailwind and calendar styles
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | CockroachDB (or PostgreSQL) connection string |
| `NEXTAUTH_URL` | Base URL of your app (`http://localhost:3000` in development) |
| `NEXTAUTH_SECRET` | Secret for signing sessions (`openssl rand -base64 32`) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth 2.0 credentials |
| `GITHUB_ID` / `GITHUB_SECRET` | GitHub OAuth App credentials |
| `DISCORD_CLIENT_ID` / `DISCORD_CLIENT_SECRET` | Discord OAuth2 credentials |
| `STRIPE_API_KEY` | Stripe secret key (`sk_test_...` or `sk_live_...`) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (`whsec_...`) |
| `STRIPE_PRO_MONTHLY_PLAN_ID` | Stripe Price ID for the Pro monthly subscription |
| `STRIPE_BASIC_MONTHLY_PLAN_ID` | Stripe Price ID for the Basic monthly subscription |
| `STRIPE_PLUS_CONFERENCE_MONTHLY_PLAN_ID` | Stripe Price ID for the +Conference monthly subscription |
| `STRIPE_PLUS_PHONE_MONTHLY_PLAN_ID` | Stripe Price ID for the +Phone monthly subscription |
| `STRIPE_PHONE_BOOTH_ID` | Stripe Price ID for one-off Phone Booth bookings |
| `STRIPE_CONFERENCE_ROOM_ID` | Stripe Price ID for one-off Conference Room bookings |

---

## Local Development

### 1. Clone the repository

```bash
git clone https://github.com/kamranscode/officebook.git
cd officebook
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Update `.env` with your database, OAuth, and Stripe credentials.

### 4. Push the Prisma schema

```bash
npx prisma db push
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. (Optional) Forward Stripe webhooks locally

Install the [Stripe CLI](https://stripe.com/docs/stripe-cli), authenticate with `stripe login`, and run:

```bash
npm run stripe:listen
```

Copy the printed `whsec_...` signing secret into `STRIPE_WEBHOOK_SECRET` in `.env`.

---

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npm run stripe:listen` — Forward Stripe webhook events to `localhost:3000/api/stripe-webhook`

---

## License

This project is licensed under the Apache License 2.0. See [LICENSE](LICENSE) for details.

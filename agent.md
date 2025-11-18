# Agent Briefing

## Stack & Purpose
- Next.js 16 App Router project (`app/`) written in TypeScript with Tailwind CSS 4 for styling (`app/globals.css`).
- Authentication handled by NextAuth Credentials provider with bcrypt password hashing (`lib/auth.ts`, `app/api/register/route.ts`).
- Prisma ORM targets a SQLite database defined in `prisma/schema.prisma`; client is exported in `lib/prisma.ts`.
- Stripe SDK (`lib/stripe.ts`) powers payment intents that are persisted via Prisma.

## Key Pages & Client Flows
- `/` (`app/page.tsx`): marketing-style landing page with calls to action for login/registration.
- `/login` (`app/login/page.tsx`): client component that POSTs credentials through `next-auth`'s `signIn('credentials')`. Redirects to `/profile` on success.
- `/register` (`app/register/page.tsx`): client form that calls `POST /api/register` and then sends the user to `/login`.
- `/profile` (`app/profile/page.tsx`): protected client component. Redirects unauthenticated visitors to `/login`, shows session info, and lets authenticated users trigger the Stripe payment intent flow. Uses `signOut` with a callback to `/`.

## API Surface
- `POST /api/register` (`app/api/register/route.ts`): Validates uniqueness, hashes the password with bcrypt, creates a Prisma `User`, and returns a sanitized payload. Responds with 400 for validation/user-exists or 500 otherwise.
- `GET|POST /api/auth/[...nextauth]` (`app/api/auth/[...nextauth]/route.ts`): NextAuth handler configured via `lib/auth.ts`. JWT sessions store the database user id on the token and expose it on `session.user.id`.
- `POST /api/create-payment-intent` (`app/api/create-payment-intent/route.ts`): Requires an authenticated session (`getServerSession(authOptions)`). Ensures a Stripe customer exists (creates and backfills `stripeCustomerId` if missing), creates a Payment Intent, stores a `Payment` row with `status: 'pending'`, and returns the Stripe `clientSecret`.

## Data Model (prisma/schema.prisma)
- `User`: cuid id, unique email, optional name, hashed `password`, optional `stripeCustomerId`, timestamps, and relation to `Payment`.
- `Payment`: cuid id, FK `userId`, integer `amount` (cents), `status`, unique `stripePaymentIntentId`, timestamp.

## Configuration & Environment
Populate `.env` before running locally:
```
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="<generate via openssl rand -base64 32>"
NEXTAUTH_URL="http://localhost:3000"
STRIPE_SECRET_KEY="<Stripe secret>"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="<Stripe publishable>"
```
Typical workflow:
1. `npm install`
2. `npx prisma db push` (or `prisma migrate` if schema changes)
3. `npm run dev`

## Integration Notes & Risks
- Passwords are hashed with bcrypt but the register endpoint does not enforce password strength or email verification.
- Stripe intent creation currently stops at returning a `clientSecret`; the UI only confirms creation, so hooking up Stripe Elements/Checkout is still needed for a real payment flow.
- SQLite is great for local dev; switch `datasource db` in `prisma/schema.prisma` for production.
- Because sessions use JWT strategy, Prisma is only consulted on login; updating user fields outside of NextAuth callbacks will not automatically refresh existing tokens.
- Tailwind 4 is enabled globally via `@tailwindcss/postcss` and `@import "tailwindcss";` in `app/globals.css`; no `tailwind.config` file is present, so use the default JIT + @theme inline tokens.

## Useful References
- Authentication wiring: `lib/auth.ts`, `types/next-auth.d.ts`, `app/providers.tsx`.
- Stripe helper: `lib/stripe.ts` (API version `2024-10-28.acacia`).
- ESLint config: `eslint.config.mjs` (Next.js core-web-vitals rules).
- TypeScript paths alias `@/*` → project root via `tsconfig.json`.

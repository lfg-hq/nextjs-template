# Next.js Starter Template

A complete Next.js starter template with authentication, payments, and database integration.

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ SQLite Database with Prisma ORM
- ✅ Authentication with NextAuth.js
- ✅ Stripe Payment Integration
- ✅ Pre-built pages (Landing, Login, Register, Profile)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Update the `.env` file with your actual values:
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `STRIPE_SECRET_KEY`: Your Stripe secret key
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

- `/app` - Next.js app directory with pages and API routes
- `/lib` - Utility functions and configurations
- `/prisma` - Database schema and migrations
- `/types` - TypeScript type definitions

## Database

The project uses SQLite with Prisma. To manage your database:

```bash
# View database in Prisma Studio
npx prisma studio

# Reset database
npx prisma db push --force-reset

# Generate Prisma Client after schema changes
npx prisma generate
```

## Deployment

Update `NEXTAUTH_URL` in `.env` to your production URL before deploying.

For production, consider switching from SQLite to PostgreSQL or MySQL.

## License

MIT

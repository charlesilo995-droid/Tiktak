# Tiktak

A full-stack social media application built with Next.js, TypeScript, Prisma, and PostgreSQL.

## Features

- Email/password authentication
- Create, edit, and delete posts
- Image uploads
- Likes and comments
- Follow/unfollow users
- Personalized timeline
- User profiles
- Search
- Notifications
- Responsive social feed

## Tech stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- NextAuth.js
- Cloudinary-ready upload support

## Local setup

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Create `.env` from `.env.example` and provide a PostgreSQL connection string and NextAuth secret.

## License

MIT

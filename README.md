# مطبخنا - Matbakhna (Next.js)

**مشروع تعليمي** - A learning project from a Full Stack web development course. All recipes, people and reviews are fictional.

## بالعربي

مطبخنا تطبيق وصفات كامل مبني بالـNext.js: صفحات بتنبني على السيرفر، وdatabase حقيقية، وتسجيل دخول، وحماية للصفحات، ولغتين (عربي وإنكليزي).

### كيف تشغّلوه على جهازكم

1. ركّبوا Node.js (نسخة LTS الحالية) وPostgreSQL.
2. انسخوا ملف `.env.example` لملف اسمه `.env`، وحطّوا فيه قيمكم الحقيقية.
3. شغّلوا هالأوامر:

```bash
npm install
npx prisma migrate dev
SEED_DEMO_DATA=1 npx prisma db seed
npm run dev
```

4. افتحوا `http://localhost:3000`.

## In English

Matbakhna is a full stack recipe app built with Next.js: server-rendered pages, a real PostgreSQL database, sign up and log in, protected pages, and two languages (Arabic and English).

### Run it locally

1. Install Node.js (current LTS) and PostgreSQL.
2. Copy `.env.example` to `.env` and fill in your own values.
3. Run:

```bash
npm install
npx prisma migrate dev
SEED_DEMO_DATA=1 npx prisma db seed
npm run dev
```

4. Open `http://localhost:3000`.

### Environment variables

| Name | What it is | Reaches the browser? |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | No (secret) |
| `BETTER_AUTH_SECRET` | Long random string that signs sessions | No (secret) |
| `BETTER_AUTH_URL` | The site's own URL, for auth | No |
| `NEXT_PUBLIC_SITE_URL` | The site's public URL (metadata, sitemap) | Yes |
| `TEST_OIDC_*` | Optional local test sign-in, leave empty in production | No |

Never commit `.env`. Only `.env.example`, with placeholders, is in the repository.

### Deploy

On Vercel, the `vercel-build` script runs `prisma generate`, `prisma migrate deploy`, a small production seed, and `next build`.

### Tech

Next.js (App Router, Cache Components), React, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Better Auth, next-intl, Zod.

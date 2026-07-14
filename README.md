# Papare UK

Sports Hub — school & club sports coverage, Sri Lanka domestic sports, UK diaspora community events, and original sports photography.

One Next.js app: the public site plus a password-protected admin panel at `/admin`. Content published in the admin panel appears on the public site immediately (same database, no separate deploy).

## Stack

- Next.js (App Router, TypeScript, Tailwind)
- PostgreSQL + Prisma
- Cloudinary for image uploads
- JWT session cookie for admin auth (no third-party auth provider)

## Setup

```bash
npm install
npm run db:seed   # creates categories + a default admin user
npm run dev        # http://localhost:3002
```

Default admin login (change after first sign-in): `admin@papareuk.com` / `ChangeMe123!`

### Cloudinary

Image uploads (post cover images, gallery photos) go through Cloudinary. Create a free account at [cloudinary.com](https://cloudinary.com) and fill in `.env`:

```
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Until these are set, image uploads in the admin panel will fail — everything else works without them.

## Structure

- `app/(site)/` — public pages: home feed, category pages, post detail, photography gallery search + detail
- `app/admin/` — admin panel: login, dashboard, posts CRUD, galleries CRUD
- `app/api/admin/` — admin-only API routes (protected by `proxy.ts`)
- `prisma/schema.prisma` — `Post` (articles) and `Gallery`/`GalleryImage` (searchable photo galleries by school/team/date) models
- `proxy.ts` — Next.js 16 middleware equivalent; gates `/admin/*` and `/api/admin/*` behind the session cookie

## Content pillars (categories)

UK School Sports, UK Club Sports, Sri Lanka Sports, Photography, Videos, Community Events, Papare Corner — seeded in `prisma/seed.ts`.

## Not built yet (MVP scope cuts)

- Multi-language toggle (English/Sinhala/Tamil)
- Photo sales/prints, sponsored content, banner ads
- Video hosting (videos category is a postable section, not an upload/embed pipeline)
- Multiple admin roles/photographer accreditation — one shared admin login for now

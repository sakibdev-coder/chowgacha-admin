# Amar Chougachha — Admin Dashboard (`chowgacha-admin`)

Standalone Next.js Admin CMS for **আমার চৌগাছা (Amar Chougachha)**.

## Modules Included
- Dashboard Analytics (`/admin`)
- Manage Unions (`/admin/unions`)
- Manage Villages (`/admin/villages`)
- Manage Schools & Colleges (`/admin/education`)
- Manage Hospitals (`/admin/hospitals`)
- Manage Attractions (`/admin/places`)
- Manage Liberation War 1971 Archive (`/admin/liberation`)
- Manage News & Events (`/admin/news`)
- Manage Photo & Video Gallery (`/admin/gallery`)
- Manage Emergency Contacts (`/admin/emergency`)
- Manage Homepage Banners (`/admin/banners`)
- Citizen Messages (`/admin/contacts`)
- Manage Admin Users & RBAC (`/admin/users`)
- SEO Settings (`/admin/seo`)

## Environment Variables
Copy `.env.example` to `.env.local` (or configure in Vercel Project Settings):
- `MONGODB_URI`, `MONGODB_DB`
- `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL`
- `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, `ADMIN_SEED_NAME`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `NEXT_PUBLIC_SITE_URL` (optional link to the public client website)

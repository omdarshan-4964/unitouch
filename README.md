# Unitouch — NFC Business Card Platform

Tap. Connect. Share. Unitouch turns a single NFC card into a dynamic digital profile — no app needed.

## What it is

Unitouch is a full-stack web platform built on Next.js. Each card holder gets a profile at `/u/[username]` that loads instantly when someone taps the NFC card. The profile lets contacts save details to their phone with one tap via vCard download.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL + RLS) |
| Icons | lucide-react |
| Font | Inter (via next/font) |
| Deployment | Vercel |

## Pages

| Route | Description |
|---|---|
| `/` | Marketing homepage |
| `/u/[username]` | Public NFC profile page |
| `/admin` | Password-protected admin dashboard |

## Getting Started

**1. Clone and install**

```bash
git clone https://github.com/your-org/unitouch
cd unitouch
npm install
```

**2. Set up environment variables**

```bash
cp .env.example .env.local
```

Fill in your Supabase credentials in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

**3. Set up the database**

Run the following SQL in your [Supabase SQL editor](https://supabase.com/dashboard/project/_/sql):

```sql
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  profile_image TEXT,
  job_title TEXT,
  company_name TEXT,
  phone TEXT,
  email TEXT,
  instagram_link TEXT,
  linkedin_link TEXT,
  twitter_link TEXT,
  website_link TEXT,
  whatsapp_link TEXT,
  address TEXT,
  cta_button_text TEXT DEFAULT 'Save Contact',
  cta_button_link TEXT,
  theme_preference TEXT DEFAULT 'dark',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON users FOR SELECT USING (true);

CREATE POLICY "Anyone can insert users"
  ON users FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update users"
  ON users FOR UPDATE USING (true);

CREATE POLICY "Anyone can delete users"
  ON users FOR DELETE USING (true);
```

**4. Run the dev server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin Panel

Visit `/admin` and enter the password to manage profiles.

- Create new profiles with full contact details
- View all active profiles
- Delete profiles
- Each profile is immediately live at `/u/[username]`

Default password: `unitouch2024`

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Marketing homepage
│   ├── layout.tsx            # Root layout + Inter font
│   ├── globals.css           # Tailwind + keyframes
│   ├── admin/
│   │   └── page.tsx          # Admin dashboard
│   └── u/[username]/
│       ├── page.tsx          # NFC profile page
│       └── loading.tsx       # Skeleton UI
├── lib/
│   ├── supabase.ts           # Supabase client
│   └── vcard.ts              # vCard generation + download
└── types/
    └── user.ts               # UniTouchUser interface
```

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

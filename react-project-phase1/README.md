# Black Rock K9 Kennels (Phase 1)
1. `npm install`
2. Copy `.env.example` to `.env`, fill Supabase URL + anon key.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. `npm run dev`
Set boarding prices in `src/lib/config.ts` (null = "Price on request").
Deploy: `npm run build`, upload `dist/` to Netlify/Vercel (SPA fallback to index.html).

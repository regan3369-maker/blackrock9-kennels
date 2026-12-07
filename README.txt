BLACK ROCK K9 KENNELS & TRAINING - website package

website/index.html       Customer website (open in a browser or upload to any web host)
owner-panel/index.html   Owner panel (separate page; PIN screen)
mobile-app/index.html    Mobile app version (bottom tab bar; add to home screen)
react-project-phase1/    React + Vite + Supabase starter (Phase 1 only)

HOW TO PUBLISH (free): drag each folder onto Netlify Drop (app.netlify.com/drop) or upload to Vercel / Cloudflare Pages / GitHub Pages. Each folder becomes its own link.

IMPORTANT
- The three HTML pages keep customer accounts, dogs, photos and the taken list ONLY in the browser of the device being used. They are not shared between devices or between the three pages, and the owner PIN is not real security.
- Boarding prices are not set yet. Edit the PRICE line near the top of the script in website/index.html and mobile-app/index.html (null = "Price on request").
- Add real dogs/puppies in the DOGS and PUPPIES lists in the same script, or through the owner panel (this device only).
- For shared data, secure owner login and booking status updates, the Supabase backend is needed. See react-project-phase1/README.md and supabase/schema.sql.
- react-project-phase1 does not yet contain the latest pages (Training, About, owner panel, mobile app).

# Portfolio on Next.js

Run from `frontend/` with Node 22. Run `npm ci`, copy `.env.example` to `.env.local`, and supply the public Supabase URL and anonymous key. Use `npm run dev` for development or `npm run build && npm start` for a production preview.

For Netlify, set the base directory to `frontend` and use the Next.js runtime. Rename the browser variables from `VITE_*` to the corresponding `NEXT_PUBLIC_*` names in the example before building. Keep privileged credentials server-side. The homepage function also accepts SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.

Run `npm run typecheck`, `npm run lint:ci` and `node --test tests/*.cjs` before release.

## Migration progress

Next.js owns the build, document metadata, direct URL entry points and 404 responses. The pages currently mount the same browser-only application so Redux, React Router, WebGL and dashboard access checks stay together. Keep the route list in sync with src/Routers/Router.tsx until issue #51 replaces the browser router. Public content still loads after hydration.

Before rollout, verify project links, invites and password resets, MFA and restricted dashboard pages, editor saves, contact submissions and visitor tracking on a preview with test data.

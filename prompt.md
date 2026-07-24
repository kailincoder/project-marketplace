## Plan: Mobile-first yarn planner with a soft, hand-drawn frontend

Build a mobile-first PWA for a yarn repository and project workflow, backed by Supabase for auth, storage, and persistence. The MVP should feel calm, personal, and visually warm, with a soft strawberry-matcha aesthetic that blends hand-drawn details, rounded shapes, and a cozy handmade feel. Keep marketplace and business inventory features out of the first release, but design the data model so they can be added later without a rewrite.

**Product goals**
1. Make yarn capture feel quick and low-friction on a phone.
2. Make the home and app experience feel distinct, artful, and welcoming.
3. Keep the frontend clean and scalable by using a hybrid structure that separates pages from reusable UI pieces.

**Frontend structure strategy**
1. Use a page-based layout for screens such as home, login, dashboard, capture, repository, and project detail.
2. Use a component-based approach for reusable UI parts such as buttons, cards, forms, hero sections, and headers.
3. Keep shared styling, theme tokens, and helper utilities in a dedicated shared layer so the app stays clean and consistent.
4. Favor a lightweight static frontend setup first, then evolve toward more structure only if the UI becomes large.

**Recommended folder layout**
- public/pages/home
- public/pages/login
- public/pages/dashboard
- public/pages/capture
- public/pages/repository
- public/pages/projects
- public/components/buttons
- public/components/cards
- public/components/forms
- public/components/hero
- public/components/header
- public/shared/styles
- public/shared/utils
- public/shared/assets

**Visual direction**
1. Use a soft strawberry-matcha palette with cream, muted pink, sage green, and warm brown accents.
2. Favor rounded corners, gentle shadows, and slightly imperfect, hand-drawn details rather than harsh modern minimalism.
3. Use handwritten or playful display typography for headings and a softer rounded sans-serif for body text.
4. Add light doodle-inspired shapes, leaf motifs, strawberry accents, and paper-like textures to create a cozy artsy feel.
5. Keep the style consistent across the home page, auth screens, and cards so the experience feels cohesive.

**Steps**
1. Define the MVP data model for users, yarn items, and projects in Supabase. Keep required yarn fields minimal: photo, optional title, color tags, weight, yarn type, and small notes/status fields.
2. Design the yarn capture flow as a phone-first wizard with three paths: guided camera-distance capture, ruler-based scale capture, and no-scale quick capture. After photo capture/upload, standardize the image frame and ask for only the smallest necessary confirmation fields before saving.
3. Design the yarn repository UI as a phone-first grid of cards with quick filters for color, weight, and yarn type, plus a compact edit surface for missed fields.
4. Design the project page as a tile-based board where a project image sits at the top and attached yarn items appear beneath it, with placeholders for missing colors or “to buy” items.
5. Define the attachment workflow between projects and yarn inventory so adding yarn to a project stays low-friction and does not introduce marketplace logic in v1.
6. Plan the Supabase-backed platform foundations: sessions, row-level access, file storage, and a data shape that can later support swaps, pricing, and business inventory.
7. Establish responsive requirements up front so the app feels polished on both phone and laptop while keeping the first release focused.

**Relevant files**
- The current app already has a simple Express server and static frontend entry. The next implementation pass should introduce the page/component structure, shared styles, and the initial screens for home, login, capture, repository, and projects.

**Verification**
1. Confirm the app has a clear home page and a clean screen-based structure.
2. Confirm shared components are reusable across multiple pages without duplication.
3. Confirm the strawberry-matcha theme is applied consistently to the main experience.
4. Confirm the first build includes yarn repository and project flow, with auth required before access.
5. Confirm the UI remains usable on both phone and laptop viewports.

**Decisions**
- MVP includes yarn repository and project flow only.
- The first version is a mobile-first PWA with a soft hand-drawn visual identity.
- Supabase remains the persistence and auth layer.
- Login should support a username-based convenience layer on top of Supabase auth while still using Supabase sessions underneath.
- Yarn metadata is confirmed manually in v1 rather than relying on AI tagging.
- Color detection should be automatic with manual correction.
- Weight should stay manual or label-assisted in v1.
- Marketplace, pricing calculator, and business inventory are deferred.
- The frontend should use a hybrid page-based and component-based structure for maintainability and clarity.


## Plan: Minimal-first UI with deferred design

Start with a functional, low-fidelity UI shell instead of drawing every component up front. The current app is a single Express server serving one static page with auth and project routes, so the safest path is to first extract reusable structural pieces, standardize spacing and behavior, and keep styling intentionally minimal. That gives you buttons, top bars, cards, and page layouts that can be redesigned later without changing the app logic.

**Steps**
1. Audit the current UI surface in `public/index.html` and classify it into page shell, top bar, buttons, forms, cards, and list states. This creates the initial component inventory and defines what should be reusable before any visual design work.
2. Refactor the static page into a minimal shared shell with semantic layout pieces: header/top bar, main content area, auth section, project list, and action areas. Keep the markup clean and stable so future design changes only touch presentation, not structure.
3. Introduce a small styling foundation using shared tokens for spacing, border radius, font scale, color roles, and button states. Use neutral, accessible defaults now so the UI is usable without visual design and can later be themed through the same tokens.
4. Extract reusable primitives for the UI elements you mentioned most: buttons, cards, layout containers, and top-bar actions. Keep them generic and prop-driven so future screens can reuse them without copying markup.
5. Make the first pass look intentionally minimal rather than unfinished: clear hierarchy, consistent spacing, readable typography, visible form controls, and empty/loading states. Avoid custom art direction until the structure is stable.
6. Add a simple design handoff path for later work by documenting the component inventory, naming conventions, and token list. This should be enough to re-skin the app later without redoing the underlying page structure.
7. After the minimal version is stable, do a second design pass that swaps the token values, adds the final palette/typography, and upgrades the header/buttons/cards visually while preserving the same component boundaries.

**Relevant files**
- `c:\Users\HMGICS\repo\project-marketplace\public\index.html` — current single-page UI to split into reusable structural pieces and minimal styles.
- `c:\Users\HMGICS\repo\project-marketplace\src\server.js` — serves the static app and auth/project endpoints; keep this stable while UI structure changes.
- `c:\Users\HMGICS\repo\project-marketplace\package.json` — confirms the lightweight server-only setup, so the plan should stay compatible with the existing stack.

**Verification**
1. Confirm the page still loads and the existing auth/project flows still work after the structural refactor.
2. Confirm buttons, cards, and top-bar actions are reused from the same markup pattern rather than duplicated.
3. Confirm the minimal version is readable and usable on mobile before any final design work begins.
4. Confirm a later theme swap can be done by changing shared tokens and styles rather than rewriting HTML or server code.

**Decisions**
- Recommended approach: minimal-first implementation, then design later.
- Scope for the first pass includes structure, semantics, and reusable primitives only; it excludes final visual branding.
- The current app should stay as a simple static frontend behind the existing Express server until the shell is stable.
- If drawings or mockups are unavailable, use low-fidelity placeholders and tokenized styles rather than blocking the build.

**Further Considerations**
1. If you want, the next step can be a component inventory prompt: a short checklist of all reusable UI pieces to define before implementation.
2. If you already have a preferred style direction later, capture it as tokens and examples so the minimal shell can be themed without touching behavior.


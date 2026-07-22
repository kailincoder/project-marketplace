## Plan: Mobile-first yarn planner

Build a mobile-first PWA for two core workflows: a yarn repository and a project page, backed by Supabase for auth, storage, and persistence. The first release should favor fast phone capture, token-based login, and very few required fields so unlabeled yarn can be tracked with minimal friction. Keep marketplace and business inventory features out of the MVP, but design the data model so they can be added later without a rewrite.

**Steps**
1. Define the MVP data model for users, yarn items, and projects in Supabase. Use token-based auth with a simple login flow, and treat username as a profile field or lookup label rather than a heavy onboarding step. Keep required yarn fields to the minimum needed to store unlabeled inventory: photo, optional title, color tags, weight, yarn type, and a small set of notes/status fields. *Depends on product decisions already captured.*
2. Design the yarn capture flow as a phone-first wizard that minimizes manual entry. Support three capture workflows: guided camera-distance capture, ruler-based scale capture, and a no-scale quick capture path. After photo upload or camera capture, auto-crop or standardize the image frame, then ask for only the smallest necessary confirmation fields before saving. *Parallel with step 3.*
3. Design the yarn repository UI as a grid/card view optimized for phone first, with quick sort/filter controls for color, weight, and yarn type, plus a compact edit surface for any fields the user skipped during capture. *Depends on step 1.*
4. Design the project page as a square/tile-based board where a project image sits at the top and linked yarn items appear directly beneath it, with placeholders for missing colors or “to buy” items. Keep project creation light so a user can start from a photo and add details later. *Depends on step 1.*
5. Define the attachment workflow between projects and yarn inventory so it stays low-friction. The user should be able to search inventory, attach matching yarn to a project, and mark missing colors as placeholders without any marketplace logic in the first version. *Depends on step 3 and step 4.*
6. Plan the Supabase-backed platform foundations: authenticated sessions, row-level access, file storage for photos, and a data shape that can later support swaps, pricing, and business inventory. Keep those later modules as placeholders only. Add a username-based convenience lookup on top of Supabase auth so sign-in stays simple while still feeling personal. *Independent of MVP implementation.*
7. Establish PWA and responsive requirements up front so the same web app works on phone and laptop now, while leaving app-store packaging as a future deployment path rather than a current target. *Depends on step 1.*

**Relevant files**
- No code files exist yet in this workspace. The next implementation pass will need to introduce the app scaffold, Supabase schema, auth flow, storage handling, and UI routes from scratch.

**Verification**
1. Confirm the first build only includes yarn repository and project page, with auth required before access.
2. Validate on a phone-sized viewport and a laptop-sized viewport that capture, repository, and project layouts remain usable.
3. Confirm that a yarn item can be added with minimal required fields, tagged, stored in Supabase, and attached to a project.
4. Confirm that missing colors can be shown as placeholders without implementing marketplace logic yet.
5. Confirm that later features remain excluded from the first release, but are still represented as future-ready concepts in the design.

**Decisions**
- MVP includes yarn repository and project page only.
- First version is a mobile-first PWA.
- Supabase is the persistence and auth layer.
- Login should support a username-based convenience layer on top of Supabase auth, while still using Supabase sessions underneath.
- Yarn metadata is confirmed manually instead of relying on AI tagging in v1.
- Color detection should be automatic with manual correction.
- Weight should stay manual or label-assisted in v1.
- Photo standardisation should support a ruler-based reference or equivalent manual scale check, with user confirmation before saving.
- The capture flow should support three modes: camera-distance guidance, ruler-based scale capture, and no-scale quick capture.
- Marketplace, pricing calculator, and business inventory are deferred.
- The first build should minimize required fields because the primary use case is unlabeled yarn; labeled yarn and online-purchased yarn can be supported later with the same schema.
- Low-cost image recognition should be used only where it is reliable: color can be extracted with lightweight non-AI image processing, but yarn weight should stay manual or label-assisted in v1 unless the user explicitly approves AI.
- If AI is added later, it should be optional and behind a manual confirmation step so costs stay predictable.

**Further Considerations**
1. Username lookup should be part of the login experience, but the session should still be managed by Supabase.
2. The photo workflow should support camera-distance guidance, ruler-based capture, and a no-scale quick path.
3. Color detection should be automatic with manual correction.
4. The next planning pass should turn this into a screen-by-screen spec and a concrete implementation sequence before any coding starts.

**Screen-by-Screen Spec**
1. Login screen: email/password auth with a username lookup layer, minimal inputs, and clear entry into the app after sign-in.
2. Capture screen: choose one of three workflows, take or upload a photo, auto-crop, and confirm the suggested color tag.
3. Yarn detail screen: review photo, adjust color, set weight manually or from label, and save with minimal friction.
4. Yarn repository screen: grid of yarn cards with filters for color, weight, and yarn type, optimized for phone browsing.
5. Project screen: project image at the top, attached yarns below, and placeholders for missing colors or needed yarn.
6. Attach flow: search yarn inventory, attach items to a project, and mark missing colors without marketplace logic.

**Implementation Sequence**
1. Set up Supabase auth, user profiles, storage, and row-level access.
2. Build the login and username lookup flow.
3. Build yarn capture with the three photo workflows and color suggestion.
4. Build yarn repository CRUD and filtering.
5. Build project creation, linking, and missing-color placeholders.
6. Add responsive polish for phone first, then laptop.

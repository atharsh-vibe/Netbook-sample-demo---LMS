# netbook LMS — client walkthrough

A faithful, clickable reproduction of the **Showcase-Design** Figma file, rebuilt as a
**Next.js 16** app with the three separate prototype flows merged into **one continuous
journey** so the client needs a single link and no Figma access.

---

## What's in it

| Route | Screen | Figma node |
| --- | --- | --- |
| `/learn/login` | Sign in | `9:11514` |
| `/learn/dashboard` | Dashboard | `9:11670` |
| `/learn/profile` | My Profile (menu open) | `9:11416` |
| `/learn/profile/details` | Profile details | `9:11539` |
| `/learn/classroom/courses` | Classroom — Courses | `9:11108` |
| `/learn/classroom/online-classes` | Online classes | `9:11758` |
| `/learn/classroom/results` | Results | `9:11589` |
| `/learn/calendar` | Calendar | `9:11147` |
| `/learn/my-courses` | My Courses | `9:11064` |
| `/learn/course/video-production-101` | Course playground | `9:10806` |
| `/learn/course/video-production-101/lesson/3` | Lesson player | `9:10890` |
| `/admin/all-courses` | All Courses | `9:9392` |
| `/admin/courses-users` | Courses Users | `9:9169` |
| `/admin/courses-users/user` | Selected user | `9:9621` |
| `/admin/assign-courses` | Assign new course | `9:9740` |
| `/admin/assign-courses/user` | Select user | `9:9874` |
| `/admin/assign-courses/user/course` | Select course | `9:10026` |
| `/admin/assign-courses/confirm` | Course assigned | `9:10188` |
| `/admin/create-course` | Create course | `9:10404` |
| `/admin/create-course/details` | Course details | `9:10333` |
| `/admin/create-course/sections` | Add sections | `9:10483` |
| `/admin/create-course/sections/2` | 2 sections added | `9:10583` |
| `/admin/create-course/sections/6` | 6 sections added | `9:10690` |
| `/admin/course-details` | Course details page | `9:11809` |
| `/showcase` | Closing slide | `15:14235` |

`/` is the **presentation deck** — a slide per screen with a live preview, the flow map,
keyboard navigation (← / →, `G` for the index) and a progress bar. Every screen also
carries a persistent **flow bar** showing which step it is and the next one, so the
client can never get lost.

`/slides` is the same deck laid out for **printing**: one screen per A4 landscape page,
so you can hit "Save as PDF" and email it to a client who cannot open a link at all.

The order of the journey lives in one file: [`src/lib/flow.ts`](src/lib/flow.ts).
Change the array there and the deck, the flow bars and the step counter all follow.

---

## Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build && npm start   # production
```

---

## Give the client one link

The app is a plain Next.js app with no server-side requirements, so any of these work.

**Vercel (fastest):**

```bash
npm run deploy
```

It will ask you to log in, then prints a `https://…vercel.app` URL — that is the single
link to send. Re-running the command redeploys an updated version to the same URL.

**Netlify / any Node host:**

```bash
npm run build
```

then serve `.next` with `npm start` (or point the host at `next build`).

**Offline:** `npm run build` and open the `.next` output with any static Node server.
Every route is statically prerendered, so the whole thing also works as a static export.

---

## Design tokens

Pulled straight from the Figma file's variables and reproduced in
[`src/app/globals.css`](src/app/globals.css):

| Token | Value | Tailwind class |
| --- | --- | --- |
| Main Blue | `#2796FD` | `bg-brand` / `text-brand` |
| Light Cyan 100 | `#EEF9FF` | `bg-brand-soft` |
| Active nav | `#C9E6FF` | `bg-brand-active` |
| Netbook yellow | `#FACF39` | `text-accent` |
| Ink | `#111111` | `bg-ink` |
| Bluish Gray 500 | `#637381` | `text-muted` |
| Dark Text Gray 700 | `#212B36` | `text-body` |
| Light Gray 100 | `#F6F7F8` | `border-line` / `bg-line` |
| Progress cyan | `#00BBCC` | `bg-progress` |

Typography is **Open Sans**, matching the design file.

---

## Structure

```
src/
  app/
    page.tsx                       the presentation deck
    admin/…                        admin panel screens
    learn/…                        learner app screens
    showcase/page.tsx              closing slide
  components/
    deck.tsx                       slide deck + flow map
    flow-bar.tsx                   "you are here in the flow" bar
    shells.tsx                     AdminShell / LearnShell
    ui.tsx                         shared primitives
    brand.tsx                      netbook mark + wordmark
  lib/
    flow.ts                        THE unified flow — edit this first
    data.ts                        mock content
```

## Note on content

The screens are sample UI from the original design file, and the closing slide says so.
Swap the strings in `src/lib/data.ts` for real content before sending it to a client.

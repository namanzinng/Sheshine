# She Shine — Clickable Prototype

> Empowering Women to Lead, Grow & Shine
> A women-only mentorship ecosystem connecting aspiring professionals with experienced leaders.

A high-fidelity, animated, clickable prototype built for executive review. Premium SaaS aesthetic
in the spirit of Linear / Notion / Stripe Dashboard, dressed in the She Shine brand.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-checked, all routes static)
```

## Tech stack

| Layer        | Choice                                            |
| ------------ | ------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Turbopack)                |
| Language     | TypeScript                                        |
| Styling      | Tailwind CSS v4 (CSS-first `@theme` tokens)       |
| Motion       | Framer Motion                                     |
| Icons        | lucide-react (SVG, no emoji icons)                |
| Fonts        | Fraunces (display) + Plus Jakarta Sans (UI/body)  |

No backend — all data is mocked in [`src/lib/data.ts`](src/lib/data.ts) so every screen is fully
navigable.

---

## Design system

Generated and persisted via the **ui-ux-pro-max** skill → `design-system/she-shine/MASTER.md`.
Style direction: **Liquid Glass** (glassmorphism + soft gradients + fluid motion).

### Brand palette (tokens in [`globals.css`](src/app/globals.css))

| Token            | Hex       | Use                          |
| ---------------- | --------- | ---------------------------- |
| `plum` / `-900`  | `#5B2C6F` | Primary brand, headings      |
| `purple`         | `#7D3C98` | Accents, active states       |
| `lavender`       | `#D7BDE2` | Soft fills, timelines        |
| `rose`           | `#E8B4A0` | Warm accent                  |
| `gold`           | `#D4AF37` | Achievement / celebration    |
| `surface`        | `#F8F6FA` | App background               |
| `ink`            | `#2C2C2C` | Body text                    |

CTA gradient is plum→purple; gold is reserved for achievement/closure moments.

### Signature utilities

`glass` · `glass-strong` · `glass-dark` · `gradient-brand` · `gradient-gold` · `text-gradient` ·
`bg-aurora` · `bg-aurora-dark` · `ring-shine` · `bg-grid` — defined in `globals.css`.

---

## Information architecture

```
Marketing
  /                       Landing (hero, program, benefits, mentors, journey, stories, FAQ)

Auth                      (auth) route group — split-screen glass shell
  /login  /signup  /forgot-password  /verify-otp

Onboarding                full-screen wizards with animated steppers
  /onboarding/mentor      6 steps: basics -> profile -> expertise -> philosophy -> topics -> review
  /onboarding/mentee      6 steps: goals -> competencies -> aspirations -> growth -> prefs -> review

App                       (app) route group — role-aware sidebar/topbar shell + role switcher
  /dashboard/mentee       assigned mentor, journey progress, SMART goals, competency growth
  /dashboard/mentor       active mentees, upcoming, program timeline, session tracker
  /dashboard/admin        KPI grid, engagement trend, function diversity, activity, matching CTA
  /discover               mentor discovery — filter, shortlist, select (max 2), profile modal
  /matching               smart matching board — drag-and-drop assignment + auto-match
  /sessions               6-month timeline w/ Notes · Tasks · Documents · Reflections tabs
  /review                 mid-program review — growth analytics, feedback, journal
  /closure                achievement experience — confetti, badges, digital certificate
  /analytics              deep analytics — charts + sortable mentor leaderboard
```

### Primary user flows

- **Mentee:** signup (role = mentee) -> OTP -> onboarding/mentee -> discover -> dashboard -> sessions -> review -> closure
- **Mentor:** signup (role = mentor) -> OTP -> onboarding/mentor -> dashboard/mentor -> sessions
- **HR Admin:** signup (role = admin) -> dashboard/admin -> matching -> analytics

The **role switcher** in the app sidebar lets reviewers jump between all three role views instantly.

---

## Component library (`src/components`)

- **ui/** — `Button`, `GlassCard`, `Badge`, `Avatar`, `Input`, `Modal`, `Reveal`/`StaggerGroup`,
  `AnimatedCounter`, `ProgressBar`/`ProgressRing`, `StatCard`, `Confetti`, `Logo`
- **charts/** — `AreaTrend`, `BarCompare`, `Donut`, `Sparkline` (hand-built animated SVG, no chart dep)
- **marketing/** — `SiteNav`, `SiteFooter`
- **auth/** — `AuthShell`
- **onboarding/** — `OnboardingShell`, `ChipSelect`, `OptionCards`, `TextArea`, `RatingRow`, `OnboardingSuccess`
- **app/** — `AppShell` (role-aware nav), `PageHeader`

---

## Animation specifications

| Pattern              | Spec                                                              |
| -------------------- | ---------------------------------------------------------------- |
| Page/section entrance| fade + 24px rise, `cubic-bezier(.22,1,.36,1)`, ~500ms            |
| Staggered lists      | 70-80ms per child via `StaggerGroup`                            |
| Card hover           | spring lift `y:-6` + shadow                                      |
| Buttons              | hover `y:-2`, tap `scale:.97` spring                             |
| Counters             | spring-driven number roll on in-view                             |
| Progress bars/rings  | width / stroke-dashoffset grow, 1-1.3s                           |
| Charts               | line `pathLength` draw + staggered point pop                     |
| Modals               | scale+fade spring from center, blurred scrim                     |
| Role/tab switch      | shared-layout `layoutId` pill (`role-pill`, `nav-active`, tabs)  |
| Closure              | confetti burst + badge spring + pulsing ring                     |

All motion respects `prefers-reduced-motion` (global override in `globals.css`).

## Accessibility

Visible focus rings (`focus-brand`), 44px+ touch targets, semantic labels on icon buttons,
keyboard-navigable OTP/forms, AA-contrast text on glass surfaces, responsive 375 -> 1440px.

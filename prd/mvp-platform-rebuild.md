# PRD: Nitara Gaming Platform MVP (Rebuild)

**Version:** 1.0  
**Status:** Draft  
**Related:** [product-consensus.md](./product-consensus.md)  
**Codebase:** `gaming-squad-central` (React + Vite + TypeScript + Supabase)

---

## 1. Overview

### 1.1 Problem statement

Nitara's competitive teams coordinate practices and scrims through WhatsApp and Discord. Messages get missed (especially on DND), attendance is inconsistent, and High Council lacks a single source of truth for operational reports.

### 1.2 Goals

1. Give **players** a reliable place to see schedules and manage attendance.
2. Give **division heads** tools to schedule events, track attendance, and manage rosters.
3. Give **High Council** database-backed reports for review and future partner conversations.
4. Maintain a **public brand presence** while keeping team operations behind authentication.

### 1.3 Non-goals (MVP)

- In-app team announcements
- VOD upload/library
- Siege, Fortnite, CS division support
- Automated tryout pipelines
- Replacing WhatsApp for private leadership comms

---

## 2. Users & roles

Existing role model is **unchanged** (`admin`, `division_head`, `user` per `user_roles` table and `useUserRole` hook).

| Role | MVP capabilities |
|------|------------------|
| **Player (`user`)** | View own division calendar, check in, mark late (within rules), view own profile and attendance history |
| **Division Head** | All player capabilities + create/edit division calendar events, manage division roster, mark attendance for any member (with override rules), log excuses |
| **Admin** | All division head capabilities across divisions + user/role management |
| **High Council** | Read-only access to cross-division attendance reports (implemented via `admin` role or dedicated read policy — TBD in tech spec) |
| **Public (unauthenticated)** | View marketing pages, game division overviews (Val + Apex), auth signup/login |

**Vetting:** Signup is public; team placement requires vetting (manual process outside MVP automation).

---

## 3. User stories & acceptance criteria

### Epic A: Public site & auth

#### A1 — Public landing
**As a** visitor, **I want** to see Nitara's brand and active divisions **so that** I understand the org and can apply.

- [ ] Home page shows Nitara branding (Council-approved assets only)
- [ ] Public pages for Valorant and Apex Legends divisions
- [ ] CTA to sign up / log in
- [ ] No private data (rosters, schedules, attendance) visible without auth

#### A2 — Sign up & log in
**As a** prospective member, **I want** to create an account **so that** I can be vetted and added to a team.

- [ ] Email/password auth via Supabase (extend existing `AuthContext` / `Auth` page)
- [ ] Profile auto-created on signup (existing `handle_new_user` trigger)
- [ ] New users default to `user` role with no team until vetted/placed

---

### Epic B: Profiles

#### B1 — Player profile
**As a** player, **I want** a profile **so that** my division and identity are visible to leadership.

- [ ] View/edit own profile: username, name, bio, avatar (extend `ProfileForm`, `profiles` table)
- [ ] Show division affiliation when assigned to a team
- [ ] Profile visible to authenticated members; public profile visibility limited to name/division on roster pages only

---

### Epic C: Rosters

#### C1 — Division roster view
**As a** division head, **I want** to see and manage my division roster **so that** I know who is on my team.

- [ ] Roster list per division (extend `team_members`, `TeamManagement`)
- [ ] Support preset roster sizes per game (Val, Apex) with custom override in `team_settings`
- [ ] Team 1 / Team 2 assignment, captain flag (existing schema)
- [ ] Free agents flagged or held in unassigned pool (TBD: field or status)

#### C2 — Roster rules presets
**As a** division head, **I want** preset roster configs **so that** I don't reconfigure every season.

- [ ] Default presets: Val (5v5 squads), Apex (3-stack teams) — exact sizes confirmed with Council
- [ ] "Custom" preset unlocks manual max players and team names

**MVP divisions:** Valorant, Apex Legends only.

---

### Epic D: Calendar

#### D1 — Division calendar
**As a** division head, **I want** to create practice and scrim events **so that** players know when to show up.

- [ ] Create event: title, date, time, type (practice / scrim), division, optional description
- [ ] Events display in division-specific **color** on shared calendar view
- [ ] Only division heads (and admins) can create/edit events for their division
- [ ] Players see events for their assigned division only
- [ ] Extend existing `Calendar` page and/or `training_sessions` table

#### D2 — Calendar visibility
**As a** player, **I want** one place to see upcoming practices **so that** I don't rely on WhatsApp.

- [ ] Calendar view: week/month list of upcoming events for my division
- [ ] Event detail shows time, type, and check-in status if window is open

---

### Epic E: Attendance

#### E1 — Player check-in
**As a** player, **I want** to check in to practice **so that** my attendance is recorded.

- [ ] Check-in window opens **5 minutes before** event start
- [ ] Player can mark **late** between 4 hours and 10 minutes before start
- [ ] After window rules: player cannot self-check-in late without division head override
- [ ] Extend `Attendance` page and `training_attendance` table

#### E2 — Division head attendance management
**As a** division head, **I want** to mark attendance for my team **so that** I have accurate records.

- [ ] Mark each player: **Present** · **MIA** · **Not showing**
- [ ] Required excuse/note field when marking not showing with valid reason
- [ ] Division head can mark late **without** the 10-minute player restriction
- [ ] Attendance tied to calendar event (session)

#### E3 — Council reports
**As a** High Council member, **I want** attendance reports **so that** I can review team accountability.

- [ ] Attendance history queryable by division, date range, player
- [ ] Summary view: attendance rate per player / per division / per event
- [ ] Export to readable format (CSV or printable view) — format TBD

---

## 4. Technical context (existing codebase)

Rebuild **extends** the current app; refactor where Lovable-generated code is unmaintainable.

| Area | Existing assets | MVP action |
|------|-----------------|------------|
| Auth | `AuthContext`, `Auth.tsx`, Supabase auth | Harden signup/vetting flow; keep auto-confirm if Council approves |
| Roles | `user_roles`, `useUserRole.ts` | Keep as-is |
| Profiles | `profiles` table, `Profile.tsx` | Extend for division affiliation |
| Rosters | `team_members`, `team_settings`, `TeamManagement.tsx` | Limit to Val + Apex; add presets |
| Calendar | `Calendar.tsx`, `AddEventDialog.tsx` | Add division colors, event types |
| Attendance | `Attendance.tsx`, `training_sessions`, `training_attendance` | Implement full policy rules in UI + DB constraints |
| Discord | `notify-discord` edge function | Optional for MVP; not required for launch |
| Public pages | `Index.tsx`, `Hero.tsx`, `Games.tsx`, division pages | Trim to Val + Apex; polish brand |

**Stack:** React 18, Vite, TypeScript, Tailwind, shadcn/ui, TanStack Query, Supabase (Postgres + RLS + Edge Functions).

---

## 5. Edge cases & error states

| Scenario | Expected behavior |
|----------|-------------------|
| Player tries to check in outside window | Show clear message with window open/close times |
| Player marks late at 9 min before | Blocked; prompt to contact division head |
| Division head marks attendance before event | Allowed (override) |
| Player not on any roster views calendar | Empty state: "Not assigned to a division yet" |
| Event created with no division | Validation error |
| User signs up but not vetted | Can log in, see public + profile only; no calendar/attendance |
| Siege/Fortnite/CS pages visited | "Coming soon" or hidden from nav |

---

## 6. Phased delivery

### Phase 1 — Backbone MVP (target: end Sep / mid Oct 2026)

1. Public site refresh (Val + Apex)
2. Auth + profiles
3. Rosters (Val + Apex presets)
4. Calendar with division colors
5. Attendance with full policy
6. Council report view (basic)

### Phase 2

- In-app team announcements
- VOD library/links
- Additional game divisions (Siege, Fortnite, CS)
- Discord webhook on event creation
- Partner-facing public stats (if Council confirms)

---

## 7. Open questions

1. **Vetting workflow:** Who clicks "approve" and how does a user get assigned to a division? (Manual admin action in MVP assumed.)
2. **Free agents:** Separate table status or unassigned `team_members` row?
3. **Council report access:** Dedicated `council` role or reuse `admin`?
4. **Timezone:** Single timezone (SAST?) for all events?
5. **Partner-facing history:** Launch or Phase 2?
6. **Exact roster presets:** Confirm Val and Apex team sizes with division heads.

---

## 8. Definition of done (MVP)

- [ ] High Council signed off on [product-consensus.md](./product-consensus.md)
- [ ] Val + Apex division heads can create events and see colored calendar
- [ ] Players can check in and mark late per policy
- [ ] Division heads can override attendance and log excuses
- [ ] Council can pull attendance report for a date range
- [ ] Public site live with no private data leakage
- [ ] Existing branding preserved unless Council submits replacements
- [ ] Deployed and usable by at least one Val and one Apex practice cycle

---

*Next artifact: Technical Scope / SOW mapping epics to sprints and DB migration plan.*

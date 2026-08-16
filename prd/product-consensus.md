# Nitara Gaming Website — Product Consensus (MVP v1.1)

**Status:** Draft for High Council sign-off  
**Decision owner:** High Council  
**Last updated:** August 2026  
**Target:** Backbone MVP **hard: 30 September 2026**; polish + validation buffer to **15 October 2026**  
**Approach:** Build on the existing [gaming-squad-central](https://github.com/EtHaN-k46/gaming-squad-central) codebase — do not scrap and rebuild from zero.

**Detailed acceptance criteria:** [mvp-platform-rebuild.md](./mvp-platform-rebuild.md)

---

## Problem

Nitara runs team operations mostly through WhatsApp and Discord. Scheduling scrims, tracking attendance, and keeping division heads aligned is painful — especially for members on DND and for leadership who need reliable records.

The website should become Nitara's **ops HQ**: a public-facing brand presence with **private, authenticated tools** for teams.

Team schedules and attendance move to the site. Team announcements stay in WhatsApp/Discord until Phase 2.

---

## Users (priority order)

| User | Primary needs |
|------|----------------|
| **Division Heads** | Schedule scrims/practices, track attendance, manage rosters, log excuses/absences |
| **Players** | See their schedule, check in / mark late, track own attendance history |
| **High Council** | Review attendance reports and operational history; approve brand usage |

WhatsApp remains for **private leadership chats** and **tryout escalations** (Division Heads + High Council minimum: Moon, Sam/HR). Discord is supplementary, not the source of truth for schedules or attendance.

**High Council access:** Report access will be implemented via **`admin` read-only UI** or a **dedicated `council` role** — Council must pick one before build (see blocking open items).

---

## What we're building (MVP)

### Backbone definition

**Backbone (by 30 Sep)** = auth, profiles, Val/Apex rosters, calendar, attendance, and basic Council report.

Public brand polish may trail by ≤2 weeks if Council-approved assets are pending. MVP is not "done" until at least **one Val and one Apex practice cycle** has run through the site.

### In scope

1. **Public site** — Brand presence, about Nitara, game divisions (Val + Apex active), join/auth entry point. Logos and brand assets require Council approval before use.

2. **Auth + vetting** — Public signup; players must be vetted before joining a team. Existing role model: `admin`, `division_head`, `user` (no new roles unless Council approves a `council` role for read-only reports). Unvetted users can log in and manage profile only — no calendar or attendance until placed on a roster.

3. **Profiles** — Player identity, division affiliation, basic info for roster display.

4. **Rosters** — Team membership per division. Preset roster rules per game with a **custom override** option for edge cases. **Free agents** = authenticated, vetted users with no team assignment; visible in an unassigned pool to Division Heads (not on Team 1/2). Preset sizes pending DH confirm (proposed: Val 5, Apex 3).

5. **Calendar** — Division heads create and manage events (practices, scrims). Each division has a **distinct color** on the calendar (e.g. Valorant red, Apex orange — exact hex TBD; Val + Apex only for MVP).

6. **Attendance** — Full policy locked (see below). Reports stored in the database for Division Heads and High Council review (in-app dashboard + CSV export).

### Out of scope (MVP)

| Feature | Phase |
|---------|-------|
| Team announcements in-app | Post-MVP |
| VOD hosting / library | Phase 2 |
| Siege X, Fortnite, CS divisions | Post-MVP (internal issues / future projects) |
| Deep Discord bot / role sync | Post-MVP (webhook notifications optional later) |
| Tryout workflow automation | Post-MVP (WhatsApp + Discord for now) |
| Partner-facing public attendance dashboards | **Phase 2** (recommended default — Council to confirm) |

---

## Attendance policy (locked)

**Org timezone:** SAST (Africa/Johannesburg) for all windows and event times — Council to confirm.

| Rule | Detail |
|------|--------|
| Check-in open | **5 minutes before** practice/scrim start (T−5) |
| Check-in close | **At event start (T+0)** — player self check-in blocked after this |
| Player late notice | Mark late on site between **T−4 hours** and **T−10 minutes** (inclusive) |
| Division Head override | Can mark a player late **at any time** (no time restriction) |
| Status options | **Present** · **Present (late)** · **MIA** · **Not showing** |
| MIA | Default if no check-in and Division Head has not marked otherwise by **event end**; Division Head may also mark MIA explicitly |
| Not showing | Set by Division Head (or player if allowed — TBD); **excuse note required** |
| Late vs status | Player "mark late" action results in **Present (late)** once event occurs; Division Head sets final status if different |
| Reporting | Attendance data logged to DB; in-app reports for Division Heads and High Council; **CSV export** |

---

## Active divisions (MVP)

- **Valorant** — active
- **Apex Legends** — active
- Siege X — back burner (do not build division-specific flows yet)
- Fortnite, CS — future; strong esports potential

---

## Success metrics

| Metric | MVP validation target |
|--------|------------------------|
| **Public brand presence** | Site live with Council-approved branding before 15 Oct |
| **Active vetted members** | Within 2 weeks of launch: rostered Val + Apex players use site for schedules (not WhatsApp) |
| **Training attendance** | ≥70% of rostered players have a check-in or DH-marked status per scheduled session |
| **Council visibility** | Council can export a date-range attendance report without developer help |
| **Operational proof** | ≥1 Val + ≥1 Apex practice week completed end-to-end on the site |

---

## Timeline

| Milestone | Target |
|-----------|--------|
| High Council sign-off on this doc + PRD | ASAP |
| Backbone MVP (auth, profiles, rosters, calendar, attendance, basic report) | **30 September 2026** |
| Public brand polish + first practice-cycle validation | **15 October 2026** |
| Phase 2 (announcements, VODs, additional games, partner dashboards) | After MVP validated with Val + Apex |

---

## Open items for Council (blocking before build)

- [ ] **Vetting:** Who approves signup and who assigns division/team? (Council / admin / Division Head invite)
- [ ] **High Council access:** Reuse `admin` with read-only UI vs new dedicated `council` role
- [ ] **Partner-facing attendance history:** Confirm Phase 2 (recommended default)
- [ ] **Org timezone:** Confirm SAST (Africa/Johannesburg)
- [ ] **Attendance edge cases:** Confirm check-in close at T+0 and MIA default at event end
- [ ] **Not showing:** Can players self-report, or Division Head only?

## Open items (non-blocking — can parallelize)

- [ ] Exact Val + Apex calendar colors (hex values)
- [ ] Exact roster preset sizes (proposed Val 5 / Apex 3 — Division Heads to confirm)

---

## Sign-off

| Name | Role | Approved | Date |
|------|------|----------|------|
| | Director | ☐ | |
| | Deputy Director | ☐ | |
| | High Council | ☐ | |
| | Tech lead / builder | ☐ | |

---

*Source: Director + Deputy Director discovery responses (Aug 2026). Conflict resolutions applied Aug 2026. Review feedback incorporated (Grok 4.5 product review, Aug 2026).*

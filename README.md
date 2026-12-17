# InfyLink — Problem-first Connection Ecosystem

InfyLink is a web-based prototype built around **problems rather than profiles**. Any member can post a problem, gig, internship or campaign — and solvers, mentors, sponsors and donors come together to resolve it. Every completed problem becomes **verified proof of work** on the solver's profile.

Open `index.html` in a modern browser, or serve the folder statically. No build step or server is required; data persists in `localStorage` (key `infylink_demo_v2`).

## Pages
| Page | Purpose |
| --- | --- |
| `index.html` | Landing page (problem-first story, roles, core flow) |
| `login.html` | Sign in — demo accounts, remember me, forgot password (simulated reset), protected workspace redirect |
| `overview.html` | Workspace dashboard — stats, roles, badges, recommended problems |
| `problems.html` | Problem Board — filter by skill, city, type, status; apply |
| `problem.html` | Problem detail — apply, sponsor (funding goal + progress), applications, mark-solved & rate |
| `post-problem.html` | Post a problem / gig / internship / campaign with optional funding goal |
| `mentors.html` | Mentor booking with Bronze / Silver / Gold Mentor Trust levels and time slots |
| `leaderboard.html` | Impact Score (solved, streak, rating, donations, mentoring, badges) + ranking |
| `transparency.html` | Funds raised at problem level, donor wall, verified organisations, solved ledger |
| `profile.html` | Verified portfolio, badge collection, DigiLocker/institution/GST/12A credentials |
| `register.html` | 3-step role-based registration with simulated verification |
| `connections.html` | Network + your applications |
| `messages.html` | Local demo messaging |
| `saved.html` | Saved problems |
| `report.html` | Project Report — Existing vs Proposed, Modules, Database Design |

## What makes it different
LinkedIn = networking · Fiverr = marketplace · GoFundMe = donations · **InfyLink = all three, tied to real problems with verified outcomes.**

## Demo sign-in
The workspace is behind a prototype login (`login.html`). Demo accounts (any password rule applies — these are sample credentials):

| Email | Password |
| --- | --- |
| harshal@example.com | demo1234 |
| aarav@example.com | demo1234 |
| ashadeep.ngo@example.org | demo1234 |

Sessions live in localStorage/sessionStorage only; sign-out clears them. Completing `register.html` also signs you in.

## Key features (implemented)
- Problem-first flow: post → apply → accept → optional mentor & sponsor → mark solved → poster rating → verified portfolio update
- Badge system (streaks, Mentor Trust, solver, impact, donor, NGO/business) and a live Impact Score
- Problem-level sponsorship with progress bars, donor wall and transparent reporting
- Verification badges: DigiLocker (simulated), institution/employer, GST/Udyam, 12A/80G or Darpan, phone OTP, email
- Flexible profiles: Student, Employee, Freelancer, Business owner, Retired professional, Homemaker, NGO representative

## Important limitations
This is a functional frontend prototype:
- Verification, OTP, payments and registries are **simulated**; no real money moves.
- Data is saved only in the current browser (localStorage); multiple devices do not sync.
- Sample data (problems, donors, leaderboard participants) is illustrative.
- No real authentication or shared backend yet.

## Suggested next stage
Backend (Node.js + Express), PostgreSQL/MongoDB, row-level security, real DigiLocker and registry APIs, payment escrow, in-app chat, admin approval panel, multi-language support, mobile app. See `report.html` → Future Work.

Primary SDG: **8 — Decent Work and Economic Growth** · Supporting: **17 — Partnerships for the Goals**

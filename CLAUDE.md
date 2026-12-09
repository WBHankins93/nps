# NOLA Pool Solutions site

## Branches and releases
Follow `RELEASE_PROCESS.md`:
- Branch from `staging` and open PRs into `staging`.
- Never push to, merge into, or open a PR against `production`. Production only moves when a person runs the "Promote staging to production" workflow.

## Project docs
- `SEO_REMEDIATION.md` (Dec 2026) wins over `SEO_CHECKLIST.md` and `CODE_SEO_IMPROVEMENTS.md` wherever they disagree.
- `REBUILD_PLAN.md` holds the phased rebuild plan.
- Business facts (phone, hours, service areas) live in `lib/business.ts`. Change them there, nowhere else.

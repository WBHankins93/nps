# Release process: dev → staging → production

Nothing goes straight to production. Every change moves through three stages.

| Stage | Branch | Deploys to | How a change gets there |
|---|---|---|---|
| Dev | any work branch, e.g. `fix/...`, `feat/...` | A Vercel preview URL for that branch | Push the branch, then open a PR into `staging` |
| Staging | `staging` (the repo's default branch) | The Vercel staging URL | Merge the PR once CI ("Build and test") and the Vercel preview pass |
| Production | `production` | nolapoolsolutions.com | Run **Actions → Promote staging to production** and type `promote` |

## Rules
- **Branch from `staging` and open PRs into `staging`.** Never into `production`.
- **Only the promote workflow writes to `production`.** It checks two things on the exact staging commit: CI passed, and Vercel's staging deployment succeeded. It also refuses if `production` has commits that never went through staging.
- **Check staging before you promote.** Open the staging URL and confirm the change looks right.
- **Rolling back:** use Instant Rollback on the Vercel project's Deployments page, then fix the problem on `staging` and promote again.

## Branch rules (GitHub rulesets, enforced)
- **`staging`**:
  - Changes arrive only through a PR, and the "Build and test" check must pass.
  - No approving review is required (single developer).
  - No force pushes and no deletion.
- **`production`**:
  - A commit is accepted only if it already passed both "Build and test" and the "Vercel" build. In practice that means a commit that went through staging.
  - No force pushes and no deletion.
  - GitHub can't exempt Actions on a personal repo, so the rule checks the commit itself instead of who pushes it.
- To change these rules, go to **Settings → Rules → Rulesets** on GitHub.

## CI
`.github/workflows/ci.yml` runs on every PR and push to `staging` or `production`. It installs, tests (`vitest run`) and builds. Lint runs too, but doesn't block yet, because there are 28 errors that predate this setup. Once those are fixed, remove `continue-on-error` from the lint step.

## One-time setup in Vercel (project `ben-hankins-projects/nps`)
1. **Settings → Environments → Production → Branch Tracking:** set the branch to `production`. Until this is done, Vercel still deploys the old setup branch to the live site.
2. **Settings → Domains:** add `staging.nolapoolsolutions.com` and assign it to the Git branch `staging`. Add the DNS record Vercel shows you. Skip this step if the auto-generated `nps-git-staging-...vercel.app` URL is enough.
3. **Optional:** in **Deployment Protection**, put a password or Vercel login on preview and staging URLs so customers and search engines don't find them.

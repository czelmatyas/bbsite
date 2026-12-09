# bbsite – BurritoBear

One-page Astro site. Work goes in src/pages/index.astro, assets in public/.

- Start new work on a new branch from the latest rmshea/bbsite main.
- Open the PR to rmshea/bbsite (base: main), never to your own fork.
- Previews are automatic: the link is posted as a comment on the PR and updates on every push.
- Don't set up Cloudflare or secrets. Failing workflows in your own fork are expected; ignore them.
- If the PR shows "Approve and run workflows", ask Mátyás to click it.
- Run `npm run build` before pushing.



## Default workflow (applies to every request)

- Before starting, sync with `upstream/main` (rmshea/bbsite) and work on a new branch from it.
- If given a Figma link, implement that frame in src/pages/index.astro.
- When asked to "push" or "PR", run `npm run build`, push the branch to the fork (`origin`), and open a PR to rmshea/bbsite (base: main).
- After a merge, sync with `upstream/main` again before the next change.

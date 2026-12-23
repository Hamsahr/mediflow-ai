# MediFlow agent rules

- One PR from the build plan at a time, on its own branch from main.
- Never push to main or production. Never merge. Never change Vercel settings.
- Never commit secrets or real patient data.
- Before opening a PR run: npm run lint, npm test, npm run build.
- Run the app, screenshot changed screens at 1366px and 390px, add them to the PR.
- Keep the existing layout and navigation.
- Stop after opening the PR and wait for review.

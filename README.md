# UPPC Portal (Static Demo)

## Deploying to Vercel

This repository is a static HTML, CSS, JavaScript, and asset site. Vercel can serve it directly; no framework or build step is required.

1. Import the GitHub repository into Vercel and select the `main` branch.
2. Leave the Framework Preset as **Other** and leave the Build Command, Install Command, and Output Directory empty.
3. Deploy from the repository root. The `vercel.json` redirect sends `/` to `/login/`.
4. Include all page folders and image assets in the Git commit. Do not set a subdirectory as the Vercel Root Directory.

The login-to-dashboard flow and the local certificate, green-card, and application-preview links are static demos. Paths under `/online/` that point to the original portal's server endpoints (for example, account registration, password reset, payment, or application submission) require the original UPPC backend and will not be handled by a static Vercel deployment.

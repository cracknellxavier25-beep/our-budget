# Our Budget: Xavier & Summer

## Deploy free on Cloudflare Pages (no domain needed)
1. Put this folder in a GitHub repo, or use **Workers & Pages → Create → Pages → Upload assets** in the Cloudflare dashboard. Pages Functions (`functions/`) need the Git method or `npx wrangler pages deploy .`.
2. You'll get a free address like `our-budget.pages.dev`.

## Turn on sharing between your phones (cloud sync)
1. Cloudflare dashboard → **Storage & Databases → KV → Create namespace**, call it `budget`.
2. Your Pages project → **Settings → Bindings → Add → KV namespace**: variable name `BUDGET_KV`, pick `budget`.
3. **Settings → Variables and Secrets → Add** a *Secret* named `SYNC_KEY` and set it to a passcode you both know.
4. Redeploy. On each phone/laptop, tap the "Saved on this device" pill (top right), enter the passcode, and press **Save & sync**.

## Optional: make the site private
Turn on **Cloudflare Access** for the project and allow only your two email addresses. Then nobody else can even load the page.

## Tip
On a phone, use **Share → Add to Home Screen** so it opens like an app.

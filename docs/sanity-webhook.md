# Sanity webhook — revalidation on publish

Configure in [Sanity Manage](https://www.sanity.io/manage) → Project **Portefolio Fusion** → API → Webhooks.

| Setting | Value |
|---|---|
| **URL** | `https://portefolio-self-one.vercel.app/api/revalidate/tag` |
| **Dataset** | `production` |
| **Trigger on** | Create, Update, Delete |
| **Filter** | `_type == "project"` |
| **Projection** | `{ "tags": ["project", "project:" + slug.current] }` |
| **HTTP method** | POST |
| **Secret** | Same value as `SANITY_REVALIDATE_SECRET` in Vercel env vars |

After publishing a project in `/studio`, the home page, `/projets` index, and project detail pages update without redeploying.

**Local testing:** use a tunnel (e.g. ngrok) pointing to `http://localhost:3000/api/revalidate/tag`, or rely on the 1h ISR fallback when the webhook is unavailable.

# Deployment guide

LocalBiz Starter exports static HTML. There is no build step, framework, backend or database.

## Test locally
Extract the generated ZIP, then open index.html. Alternatively run python -m http.server 8000 in the extracted folder and visit http://localhost:8000.

## GitHub Pages
1. Create a repository for the generated website and upload the extracted files (index.html must be at the root).
2. Open Settings → Pages.
3. Choose Deploy from a branch, select main and /(root), then save.
4. Wait for the deployment URL. Configure a custom domain and DNS records in Pages settings if needed.

## Netlify
1. Sign in and choose Add new site → Deploy manually.
2. Upload the extracted website folder.
3. Configure a custom domain in Domain management if required.

## Cloudflare Pages
1. Create a Pages project and connect the repository, or use direct upload if available.
2. Leave the build command empty for this plain static site.
3. Set the output directory to the project root and deploy.

Provider interfaces and plan limits can change. Follow the current dashboard instructions.

## Before launch
- Confirm owner approval for all copy, contact details and claims.
- Verify phone, email and WhatsApp links.
- Use only images with appropriate usage rights.
- Test mobile layout and keyboard navigation.
- Configure a custom domain and HTTPS.
- Hand hosting and domain account access to the business owner.
- This export does not include booking, payments, analytics or a form database.

## Original starter template
For the repository's original root starter, also replace placeholders in js/config.js, update title and Open Graph metadata, set the website URL, and test the structured data before deployment. Never publish fabricated reviews, ratings, certifications or guarantees.

# Deployment

LocalBiz Starter is a static website and can be hosted by any static web host.

## Before publishing
- Replace every placeholder in `js/config.js`.
- Update the title, description and Open Graph metadata in `index.html`.
- Set the real website URL in `js/config.js`.
- Confirm the business owner approved all published text, images and contact details.
- Test phone, email and WhatsApp links.
- Check keyboard navigation and mobile layout.
- Do not publish fabricated reviews, ratings, certifications or guarantees.

## Local preview
Run `python -m http.server 8000` from the project root and open `http://localhost:8000`.

## Hosting
Deploy the repository root to GitHub Pages, Netlify, Cloudflare Pages or another static host. Follow the provider's current instructions for plain HTML sites.

## After deployment
- Confirm HTTPS is enabled.
- Test the live site on desktop and mobile.
- Check page metadata and structured data.
- If adding a server-side form, provide validation, abuse protection, a privacy notice and a retention policy.

# LocalBiz Starter Website Generator

A no-build browser website builder for freelancers and developers creating websites for local businesses.

## Run
From the repository root run `python -m http.server 8000`, then open `http://localhost:8000/generator/`.

## Features
- Five business presets: general local business, electrician, plumber, restaurant/café and barber/salon.
- Brand colour and typography customization.
- Upload a logo, hero image and up to eight gallery images. Images are embedded in the exported HTML; no image is uploaded to a server. Each image is limited to 2 MB.
- Toggle Services, About, Gallery and Contact sections on or off.
- Add and remove service cards.
- Live website preview with desktop and mobile width modes.
- Local SEO title, meta description and keyword suggestions.
- Export a standalone HTML file or a ZIP containing the complete website and a README.

## Privacy and limitations
All generation runs in the browser. No business details or images are uploaded and no external API is called. SEO text is a local suggestion, not live keyword research or a ranking guarantee. The exported website is static HTML; it does not include booking, payments, analytics, a backend or a form database. Verify all content, links, claims and image usage rights before publishing. The ZIP is intentionally self-contained and may be large when several high-resolution images are embedded.

See `docs/deployment.md` for hosting instructions. MIT License.

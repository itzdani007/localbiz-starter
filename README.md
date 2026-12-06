# LocalBiz Starter

A lightweight, dependency-free website starter for freelancers and developers building websites for local businesses. Built with plain HTML, CSS and JavaScript.

## Features
- Responsive starter website and standalone electrician template
- Browser-based Website Generator with five business types: general, electrician, plumber, restaurant/café and barber/salon
- Custom accent colour and typography
- Live preview of the actual generated static page
- Complete ZIP export (index.html and README) and standalone HTML export
- Local SEO title, meta description and keyword suggestions
- No build step, backend or external API required

## Website Generator
Run python -m http.server 8000 from the repository root and open http://localhost:8000/generator/. All form data remains in the browser. The SEO helper generates editable suggestions from supplied details; it does not query live search volume or guarantee rankings. ZIP export packages a complete static HTML site. The generator does not automatically publish websites. See generator/README.md and docs/deployment.md.

## Templates
| Template | Path | Status |
| --- | --- | --- |
| General local business starter | Repository root | Available |
| Electrician | templates/electrician/ | Available |
| Plumber, restaurant/café, barber/salon | Website Generator presets | Available as generated layouts |

## Preview electrician template
Run python -m http.server 8000 from the repository root and open http://localhost:8000/templates/electrician/.

## Important notes
- Contact links open the visitor's phone, email or WhatsApp app; there is no form database or automatic sending.
- Get the business owner's permission before publishing contact details.
- Replace all placeholders and demo branding before launch.
- Do not publish fabricated testimonials, ratings, certifications, guarantees, addresses or claims.
- The generator's static export does not include booking, payments, analytics or a backend.

## Documentation
- docs/customization.md
- docs/deployment.md
- templates/electrician/README.md
- generator/README.md
- CONTRIBUTING.md

## Checks
GitHub Actions checks JavaScript syntax, local assets and core project files.

## License
MIT. See LICENSE.

# LocalBiz Starter

A lightweight, dependency-free website starter for freelancers and developers building websites for local service businesses.

LocalBiz Starter uses plain HTML, CSS and JavaScript. Business details and page content are configured in one file, keeping the template reusable and approachable for beginners.

## Features

- Responsive layout for mobile, tablet and desktop
- Central business configuration in `js/config.js`
- Service cards and contact-form options generated from one services list
- Accessible mobile navigation and keyboard focus styles
- Quote-request form that prepares a WhatsApp message draft
- Basic LocalBusiness structured data (JSON-LD)
- SEO and Open Graph starter metadata
- No framework, build step, external font or runtime dependency
- MIT licensed

## Quick start

1. Clone or download this repository.
2. Open `js/config.js`.
3. Replace every placeholder with accurate, authorized business information.
4. Edit the `content` object and `services` array.
5. Set `whatsappNumber` to the international number using digits only, including the country code.
6. Update the title and metadata in `index.html`.
7. Preview locally:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
.
├── .github/workflows/ci.yml
├── assets/favicon.svg
├── css/style.css
├── docs/
│   ├── customization.md
│   └── deployment.md
├── js/
│   ├── config.js
│   └── main.js
├── tests/check_project.py
├── .gitignore
├── CONTRIBUTING.md
├── index.html
├── LICENSE
└── README.md
```

## Important notes

- The contact form does not send data to a server or store visitor information. It opens WhatsApp with a pre-filled draft that the visitor must review and send.
- A valid WhatsApp number is required. Do not publish personal numbers without permission.
- Replace all placeholder text and metadata before deploying.
- Do not add fabricated testimonials, star ratings, certifications, guarantees, addresses or business claims.
- The starter does not include analytics, cookies, a backend, booking, payments or spam protection.
- If you add a backend or third-party services, document their data handling and applicable privacy requirements.

## Documentation

- [Customization guide](docs/customization.md)
- [Deployment guide](docs/deployment.md)
- [Contributing guidelines](CONTRIBUTING.md)

## Checks

A GitHub Actions workflow runs a lightweight check to confirm local assets and core project files are present on pushes and pull requests.

## License

MIT. See [LICENSE](LICENSE).

# LocalBiz Starter

A lightweight, dependency-free website starter for freelancers and developers building websites for local service businesses.

LocalBiz Starter is designed to be easy to customize with basic HTML, CSS and JavaScript. Business content and contact details live in one configuration file, while the layout and behavior remain reusable.

## Features

- Responsive layout for mobile, tablet and desktop
- Central business configuration in `js/config.js`
- Service cards generated from configuration data
- Accessible navigation with a mobile menu
- Quote-request form that prepares a WhatsApp message draft
- Basic LocalBusiness structured data (JSON-LD)
- SEO and Open Graph starter metadata
- No framework, build step, external font, or runtime dependency
- MIT licensed

## Quick start

1. Download or clone this repository.
2. Open `js/config.js`.
3. Replace all placeholder business information with accurate, authorized details.
4. Add, edit, or remove entries in the `services` array.
5. Set `whatsappNumber` to the international number without `+`, spaces, or punctuation.
6. Update the page title, description, canonical website URL, and social metadata in `index.html`.
7. Open `index.html` in a browser or run a local server.

For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
.
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css
├── docs/
│   ├── customization.md
│   └── deployment.md
├── js/
│   ├── config.js
│   └── main.js
├── .gitignore
├── CONTRIBUTING.md
├── index.html
├── LICENSE
└── README.md
```

## Important notes

- The contact form does not submit data to a server or store visitor information. It opens WhatsApp with a pre-filled draft that the visitor must review and send.
- A valid WhatsApp number is required. Do not publish personal numbers without permission.
- Replace all placeholder text and metadata before deploying.
- Do not add fabricated testimonials, star ratings, certifications, guarantees, addresses, or business claims.
- The starter does not include analytics, cookies, a backend, booking, payments, or spam protection.
- If you add a backend or third-party services, document their data handling and applicable privacy requirements.

## Browser support

The project uses standard HTML, CSS and modern JavaScript supported by current evergreen browsers.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).

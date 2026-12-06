# LocalBiz Starter

A lightweight, dependency-free website starter for freelancers and developers building websites for local businesses.

LocalBiz Starter is built with plain HTML, CSS and JavaScript. It includes a configurable starter site and a growing collection of standalone industry templates. Each template can be previewed, customized and deployed independently.

## Features

- Responsive, mobile-first layouts
- Reusable templates organized by industry
- Centralized business configuration in JavaScript
- Service cards generated from configuration
- Accessible navigation and keyboard focus styles
- Optional WhatsApp quote-request flow (visitor reviews and sends the draft)
- Basic Schema.org structured data
- SEO and Open Graph starter metadata
- No framework, build step, external font or runtime dependency
- MIT licensed

## Website Generator

A browser-based tool is available at [generator/](generator/). Run the local server from the repository root and open `http://localhost:8000/generator/`. Enter business details, edit services, review the content preview and download a generated `config.js` for the General or Electrician template. All data stays in the browser; this MVP does not upload data, generate a complete ZIP or deploy websites. See [generator documentation](generator/README.md).

## Templates

| Template | Path | Status |
| --- | --- | --- |
| General local business starter | Repository root | Available |
| Electrician | [templates/electrician](templates/electrician/) | Available |
| Plumber | Planned | Not started |
| Restaurant | Planned | Not started |

### Preview the electrician template

From the repository root, run:

```bash
python -m http.server 8000
```

Open [http://localhost:8000/templates/electrician/](http://localhost:8000/templates/electrician/).

Read the [Electrician Template guide](templates/electrician/README.md) for customization and launch instructions.

## Quick start: general starter

1. Open `js/config.js`.
2. Replace placeholders with accurate, authorized business information.
3. Edit the `content` object and `services` array.
4. Set `whatsappNumber` to an approved international number using digits only, including country code.
5. Update the title and metadata in `index.html`.
6. Preview with the local server command above.

## Project structure

```text
.
├── .github/workflows/ci.yml
├── assets/
├── css/
├── docs/
├── js/
├── templates/
│   └── electrician/
│       ├── config.js
│       ├── index.html
│       ├── main.js
│       ├── README.md
│       └── styles.css
├── tests/
├── CONTRIBUTING.md
├── index.html
├── LICENSE
└── README.md
```

## Important notes

- The contact forms prepare WhatsApp message drafts; they do not send messages automatically or store submissions.
- Configure a WhatsApp number only with the business owner's permission.
- Replace all placeholder text, metadata and demo branding before deploying a client website.
- Do not publish fabricated testimonials, star ratings, certifications, guarantees, addresses or business claims.
- The starter does not include analytics, cookies, a backend, booking, payments or spam protection.
- If you add a backend or third-party services, document their data handling and applicable privacy requirements.
- The electrician template's "Volt & Co." name and illustration are demo placeholders, not a real business endorsement.

## Documentation

- [Customization guide](docs/customization.md)
- [Deployment guide](docs/deployment.md)
- [Electrician template](templates/electrician/README.md)\n- [Website Generator](generator/README.md)
- [Contributing guidelines](CONTRIBUTING.md)

## Checks

GitHub Actions checks JavaScript syntax and verifies local assets and core project files for the root starter, electrician template and generator.

## License

MIT. See [LICENSE](LICENSE).

# LocalBiz Starter Website Generator

A browser-based configuration generator for the root LocalBiz Starter website and the Electrician template.

## Run locally

From the repository root:

```bash
python -m http.server 8000
```

Open [http://localhost:8000/generator/](http://localhost:8000/generator/).

## How to use

1. Choose either Electrician or General local business.
2. Enter accurate business contact details and approved website copy.
3. Add, edit or remove services.
4. Review the live content preview.
5. Select **Generate configuration** or **Download config.js**.
6. Replace the existing configuration file in the selected template folder with the downloaded file.
7. Run the website locally and test every link and contact action before deployment.

For Electrician, replace `templates/electrician/config.js`. For General local business, replace `js/config.js`.

## Privacy and limitations

All generator logic runs locally in the visitor's browser. The form does not submit business information to a server, and the generator does not use cookies, analytics or external APIs. The downloaded file is generated on-device.

The preview is a content preview, not a full live rendering of the selected template. This first version generates configuration files; it does not yet package a complete website ZIP or deploy a site.

Never publish unverified claims, personal contact information without permission, fabricated testimonials or unlicensed images. The user is responsible for reviewing the generated configuration and testing the final site.

## License

MIT. See the repository root LICENSE.

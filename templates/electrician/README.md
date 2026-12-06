# Electrician Template

A responsive, dependency-free website template for independent electricians and electrical service businesses. Part of [LocalBiz Starter](https://github.com/itzdani007/localbiz-starter).

## Preview locally

From the repository root, run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/templates/electrician/`.

## Customize

1. Edit `config.js` and replace the sample business name, service area, contact information and copy.
2. Add only services the business is qualified and authorized to provide.
3. Set `whatsappNumber` to an approved international WhatsApp number using digits only, including country code.
4. Replace the illustrative CSS artwork with photographs the business has permission to publish, if desired.
5. Update the title and description in `index.html`.
6. Test all links, mobile navigation and the form before launch.

## Contact form behavior

The form validates required fields in the browser and opens a WhatsApp message draft. It does not send the message automatically, store submissions or transmit form data to LocalBiz Starter. The visitor must review and send the message. No WhatsApp number is included in the demo configuration.

## Before client delivery

- Obtain approval for all copy, branding, contact details and images.
- Confirm the business's service area and qualifications.
- Do not invent testimonials, ratings, certifications, response-time promises or guarantees.
- Add a privacy notice if the deployed site or any added third-party service processes personal data.
- Configure hosting, domain and HTTPS.
- The example name "Volt & Co." is placeholder demo content, not a real business endorsement.

## License

This template is distributed under the repository's MIT License. See the root [LICENSE](../../LICENSE).

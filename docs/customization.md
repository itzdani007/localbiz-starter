# Customization guide

## Business information
Edit `js/config.js`. Replace the placeholder values in the `business` object. Use only accurate information that the business owner has approved for publication.

- `name`: public business name.
- `category`: Schema.org type such as `Electrician`, `Plumber`, `Restaurant`, or `LocalBusiness`.
- `phoneDisplay`: readable phone number.
- `phoneInternational`: phone number for the `tel:` link, including country code.
- `email`: public contact email.
- `city`, `region`, `country`: public location.
- `serviceArea`: areas served.
- `website`: canonical public website URL.
- `whatsappNumber`: international digits only, without plus sign or punctuation.

## Page content and services
Edit the `content` object for the headline, introduction and about section. Edit the `services` array to add or remove service cards. The cards and form options are generated from the same array.

## Colors and layout
Edit the CSS custom properties at the top of `css/style.css`. The main brand color is `--brand`; page width is `--content`; card corners use `--radius`.

## Contact form
The form prepares a WhatsApp message in the visitor's browser. It does not submit data to a server or store visitor information. The visitor reviews and sends the message manually. A valid WhatsApp number must be configured.

## Structured data
The page generates basic LocalBusiness JSON-LD from the configuration. Choose a correct Schema.org type and publish only accurate details. Structured data does not guarantee enhanced search results.

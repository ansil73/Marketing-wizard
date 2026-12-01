# Marketing Wizards

A static website for a digital services business in Kerala. Customers can browse the site in English, Malayalam, or Hindi, compare package terms and prices, and prepare service-specific enquiries through WhatsApp.

## Build and preview

Keep the complete source tree together, including the assets in `dist/`. From the project directory, run:

```sh
node build.mjs
python3 -m http.server 8080 --directory dist
```

On Windows, `py -m http.server 8080 --directory dist` is an alternative. Visit http://localhost:8080/en/ in a browser. Use /ml/ and /hi/ to open the other languages. Use an HTTP server so that links and assets beginning with a slash resolve correctly.

## Hosting

Build with Node.js, then serve the contents of `dist/` from the root of a static website. Preserve the directory layout so that every localized page works when opened directly. Keep source files and owner notes outside the public directory.

WhatsApp, phone and email actions use the visitor’s device and installed apps. The visitor sends the final message. Hosting the static site requires no messaging credentials or enquiry database.

## Owner handover

See CONTENT.md for editing instructions.

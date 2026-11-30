# Editing the website

Edit the source, rebuild with `node build.mjs`, then check the changed page in each language and both themes.

| Change | Source and guidance |
|---|---|
| Packages, prices and add-ons | Edit the service records in `content.mjs`. Keep service IDs stable because enquiry links refer to these IDs. Prices are numeric rupee amounts. Keep monthly and project labels accurate. |
| Package allowances and FAQ | Update the associated service descriptions and related FAQ answers together. Check the first six months of product uploads and the full year of maintenance separately. |
| Quality, About, Privacy and Service Terms | Edit the corresponding topic in `content.mjs`. Match actual features and agreed commercial terms. |
| Main pages, navigation and layout | Edit page construction in `build.mjs` and navigation labels in `labels.mjs`. A change belongs in all three language versions. |
| Enquiries and contacts | Start at `contact.mjs`. Keep international dialing codes on both phone links and digits only in the WhatsApp destination. Update both email links when an address changes. Verify the contact page, footer and floating chooser. |
| Logo and photographs | Keep the supplied brand master. Replace the web image in `dist/assets/` or update its reference in the template. Check proportions, small-screen legibility and contrast on both themes. |
| Portfolio | Update the work template and its image references. Keep concept labels until real material and permission to publish are available. |
| Theme and spacing | Edit the stylesheet linked in the page head. Check focus rings, body text, form fields and buttons on both backgrounds. |
| Domain | Set the SITE_ORIGIN environment variable to your complete HTTPS origin before running the production build. Check canonical links, language alternatives, sitemap and social sharing metadata on deployed pages. |

Keep the agency site available in all three languages. The two-language offer on the pricing page describes client projects. Verify prices in both the public catalogue and the prepared WhatsApp message.

The studio homepage headline, hero artwork selector and project introductions are in studio.mjs. The interactive concept previews and their translated category details are in showcase.mjs. Their presentation is in dist/redesign.css and dist/showcase.css. Rebuild after changing either content module.

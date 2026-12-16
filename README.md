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

## Design and content

The build generates English, Malayalam and Hindi HTML from shared service records and translated labels. Edit packages, terms and FAQ in `content.mjs`, navigation in `labels.mjs`, and phone/email details in `contact.mjs`. The homepage and completed projects use `studio.mjs`. The numbered Websites, Meta Ads and Branding slides use `dist/studio-slides.css` and `dist/studio-slides.js`. They support touch, keyboard and reduced motion. Prices come from the same service records as the Packages page. The three illustrative project dialogs use `showcase.mjs`. Localized interactive components live in `experience.mjs`. Source changes to the browser CSS, JavaScript and assets go directly in `dist/`. Rebuild and commit the generated pages along with the source.

The emblem uses a self-hosted WebP image and CSS perspective. The emblem starts floating when the scene enters view. Pointer input and available motion sensors can steer it. Automatic animation works independently of sensor access and pauses off screen. Reduced-motion mode shows the still emblem. Lower-power devices retain the float and pointer interaction while skipping the animated halo and extra particles. The completed project cards follow the hero. Design studies are labeled independently. The fonts and their licenses are in `dist/assets/`.

## Domain and publishing

The production canonical origin is `https://marketingwizards.in`. Navigation and asset references in the generated pages are relative to each page, so they work from a repository subpath as well. The Pages workflow sets the fallback path for the global 404 page. The domain declaration lives in `dist/CNAME`, the published folder. The header uses the real emblem alongside a live-text plural wordmark. A standalone mark is available in `brand/wordmark.svg`. The original identity board, including its former spelling, is preserved outside the published site in `archive-old/original-identity-board.png`.

After preview approval, merge the feature branch into main to run the GitHub Pages build. In repository Settings → Pages, set the custom domain to `marketingwizards.in` only after obtaining control of that exact domain. Follow GitHub’s Pages DNS instructions at your registrar, verify DNS, and enable HTTPS. The CNAME file by itself does not configure a custom domain on a GitHub Actions deployment. A separately registered domain containing “kerala” would require different DNS, CNAME and canonical settings.

## Protect the publishing branch

The **Verify website** job builds and checks pull requests with read-only permissions.
On `main`, the workflow uploads the checked site. A separate job with Pages deployment
permissions publishes the artifact without checking out the repository.

Once this workflow is on `main` and **Verify website** has passed, download
[`protect-main.json`](.github/protect-main.json). In **Settings → Rules → Rulesets**,
choose **New ruleset → Import a ruleset**, select the file, review the target
and set enforcement to **Active** before saving. Confirm it appears on the
[rules page](https://github.com/ansil73/Marketing-wizard/rules).
Committing this file alone does not activate the GitHub rule.

The rule blocks deletion and force pushes on `main`, requires a pull request
with conversations resolved, and requires the GitHub Actions check on an up-to-date
branch. The owner can merge without a second reviewer. Keep the check name in
sync with the active rule if you rename it. Restrict the `github-pages`
environment to the branch `main` under **Settings → Environments**.

Keep credentials outside the repository. The verifier rejects symlinks, hard
links, hidden paths and unapproved file types in `dist/`. Review the public file
list in `scripts/verify.py` before introducing new formats. See [SECURITY.md](SECURITY.md)
for private reporting and incident response.

## Browser checks

The planner and contact form share validation in `dist/contact.js`. The Business type and What does your business need? fields strip Unicode numbers after typing, pasting or completing an input composition. They need at least one letter. The optional business name, phone number and budget are separate fields.

After building, run the optional browser tests in a Python environment with Playwright installed.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 scripts/browser_checks.py
```

Set `MW_CHROMIUM` to use an existing Chromium executable. The test starts a temporary local server, checks all three languages, exercises the desktop logo and inspects the WhatsApp URLs without messaging anyone.

## Review the redesign

Run `python3 scripts/verify.py` after building to check the HTML links, asset references, fragment IDs, canonical URLs, language alternatives, CNAME and sitemap. The English homepage screenshots at 390 px and 1920 px are in `preview/`.

The English homepage scored 92 for performance and 100 for accessibility, best practices and SEO in a local Lighthouse 13.6.0 mobile run. Largest contentful paint was 3.2 seconds. Browser interaction checks used Chromium at 360, 390, 768 and 1920 pixels across the three languages. Real handset sensors and production DNS require a separate check on the owner's device and domain.

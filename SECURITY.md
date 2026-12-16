# Reporting a security problem

If something on marketingwizards.in looks unsafe, use **Report a vulnerability**
in this repository's Security tab when available. Otherwise, email
marketingwizard.ansil@gmail.com with the subject “Marketing Wizards security”.

Include the page URL without any personal query parameters, what happened,
and when you noticed it. Redact customer details from screenshots. Never
send passwords, access tokens, recovery codes or private customer messages.
Keep the report private while we investigate.

## For maintainers

- Treat the repository, history and everything published from `dist/` as public.
  Keep credentials and customer information out of all three. If a credential
  is exposed, revoke or rotate it at the provider immediately. Deleting the
  file alone leaves earlier copies in history.
- Review changes to the workflow, build scripts, contact links and domain
  before merging. Check the destination numbers before sending an enquiry.
- If a release is wrong, revert the change through a pull request, check
  the new Pages deployment and confirm the live domain and contact links.

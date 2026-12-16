# Repository security configuration checklist

The workflow files in this repository provide automated checks. They do not replace the following GitHub repository settings, which must be enabled by an administrator.

## Required GitHub settings

1. **Private vulnerability reporting:** Settings → Security → enable private vulnerability reporting.
2. **Dependabot alerts:** Settings → Security → enable Dependabot alerts and the dependency graph.
3. **Secret scanning:** Enable secret scanning and push protection when available for this repository plan.
4. **Branch protection / ruleset for `main`:**
   - Require a pull request before merging.
   - Require at least one approval where a second reviewer is available.
   - Require the `Secret and dependency audit` status check.
   - Require branches to be up to date before merging.
   - Block force pushes and deletion.
   - Restrict direct pushes to trusted maintainers.
5. **Actions:** Keep the default workflow token permission read-only. Grant write permissions only to jobs that need them. Review third-party Actions before use and pin them to full commit SHAs for a higher-assurance supply chain.
6. Review repository collaborators and remove unneeded access.

## GitHub Pages limitation

GitHub Pages serves static files and does not provide application server middleware. A repository cannot set arbitrary HTTP response headers such as Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, or Permissions-Policy through a `.htaccess` file or HTML meta tag with equivalent guarantees. Configure response headers at a reverse proxy/CDN/custom hosting layer if required.

## Application data warning

The current application tracker persists records in each browser's `localStorage`. These records are not transmitted to a protected central database and are not authenticated, authoritative application records. Do not use it to collect or display real citizens' sensitive data. A real submission/status service requires a trusted backend, authentication, authorization, server-side validation, CSRF protection where cookie sessions are used, rate limiting, audit logging, secure secret storage, and an approved privacy/retention policy.

## Incident response

If a secret is exposed, revoke/rotate it at the issuing provider first, then remove it from the repository history as appropriate. Deleting a secret from the latest commit does not invalidate it.

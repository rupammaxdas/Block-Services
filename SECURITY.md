# Security Policy

## Supported Versions

Block Services is currently maintained on the default `main` branch.

| Version | Supported |
| --- | --- |
| Latest code on `main` | Yes |
| Older commits and unmaintained copies | No |

Security fixes are applied to the latest maintained version where practical.

## Reporting a Vulnerability

Please do not publish exploit details, credentials, personal information, or sensitive user data in a public issue.

Report suspected vulnerabilities privately using GitHub's **Report a vulnerability** feature on this repository's Security tab:

https://github.com/rupammaxdas/Block-Services/security/advisories/new

Include a clear description, potential impact, safe reproduction steps, affected files/versions, and any suggested mitigation. Please allow the maintainer reasonable time to investigate and coordinate a fix before public disclosure. Never include real citizen documents, Aadhaar numbers, phone numbers, or other personal data in a report.

## Scope and Data Handling

Block Services is a public information website. The current application tracker stores demo records in each visitor's browser using `localStorage`. This is not an official government submission service, shared database, authenticated account system, or verified application-status service.

Do not submit real personal or identity documents through an unverified demo workflow. Do not store API keys, credentials, tokens, Aadhaar data, or other sensitive citizen information in client-side code, browser storage, or public repository files.

## Security Controls and Limitations

Automated dependency, secret, build, and pull-request checks are defined in `.github/workflows/security.yml`. Dependabot update schedules are defined in `.github/dependabot.yml`.

The administrator must separately enable GitHub Dependabot alerts, secret scanning/push protection where available, private vulnerability reporting, and branch protection/rulesets. See `.github/SECURITY_REVIEW.md`.

GitHub Pages is static hosting. It does not support server middleware or arbitrary HTTP response-header configuration from repository files. HTML metadata is not an equivalent substitute for response headers such as Content-Security-Policy or Strict-Transport-Security. Use an appropriate server/CDN/reverse proxy for those controls.

## Response

The maintainer will acknowledge reports when practical, investigate reproducible issues, and provide an update on remediation or reasons a report is not accepted.

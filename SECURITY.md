# Security Policy

## Supported Version

The `main` branch is the supported version of this prototype.

## Reporting

Please open a private security advisory in GitHub or contact the repository owner directly. Do not disclose exploitable issues publicly before a fix is available.

## Baseline Rules

- Never commit API keys, tokens, passwords, private prompts, or customer data.
- Keep provider keys on a backend or in a secret manager; this static app should only show placeholder values.
- Run `npm test`, `npm run build`, and `npm run security:audit` before release.
- Review GitHub Dependabot and CodeQL alerts before publishing.

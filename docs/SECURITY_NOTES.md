# Security notes

## Secrets

- The only secrets are `RESEND_API_KEY` (and the destination email). They are read server-side in `src/app/api/contact/route.ts` and are never prefixed `NEXT_PUBLIC_`, so they never reach the browser bundle.
- `.env*` is git-ignored except `.env.example`, which contains no values.
- Scan on 31 Dec 2026: no API keys, tokens, private keys or passwords in the repository (regex scan for OpenAI, Anthropic, Resend, GitHub, AWS and private-key patterns).

## HTTP headers (`next.config.ts`, all routes)

| Header | Value |
|---|---|
| Content-Security-Policy | `default-src 'self'`; scripts and styles from self plus inline; `img-src 'self' data: blob:`; `connect-src 'self'`; `frame-ancestors 'none'`; `form-action 'self'`; `object-src 'none'`; `base-uri 'self'` |
| X-Frame-Options | DENY |
| X-Content-Type-Options | nosniff |
| Referrer-Policy | strict-origin-when-cross-origin |
| Permissions-Policy | camera, microphone and geolocation disabled |
| Strict-Transport-Security | 2 years, includeSubDomains |
| X-Powered-By | removed |

`'unsafe-inline'` for scripts is needed for the pre-paint theme script and Next.js's inline bootstrap. The site loads no third-party scripts, so the remaining risk is low. A nonce-based CSP would require dynamic rendering of every page and was not worth losing static generation.

## Contact endpoint

- Body size capped at 20 KB, strict JSON parsing, server-side validation (the same rules the client uses).
- Spam: hidden honeypot field, minimum 3-second fill time, more than 3 links rejected. Bots receive a normal 200 response so they don't retry; nothing is sent.
- Rate limit: 5 messages per IP per hour. This is **in-memory per serverless instance**, so a determined sender could get more through by hitting several instances. If spam becomes a problem, add Upstash Redis or Vercel's WAF rate limiting.
- All user input is HTML-escaped before it's placed in the email body. `reply_to` is the visitor's address, so you reply directly from your inbox.
- Logs record only provider status codes and error names, never message content or addresses.

## Privacy

- Phone number deliberately excluded from the site and the public CV.
- No email address is published until the owner sets `profile.links.email`.
- No analytics, cookies or third-party trackers. The theme choice is stored in `localStorage` only.
- Brand asset pages (`/brand/*`) are `noindex` and disallowed in robots.txt.

## Dependencies

`npm audit` on 31 Dec 2026: 0 vulnerabilities (production and dev). Re-run it before each release.

# Portfolio

Source of [heuer.ovh](https://heuer.ovh), built with [Astro](https://astro.build) and deployed on Vercel.

## Development

```bash
npm install
npm run dev
```

The site runs at [http://localhost:4321](http://localhost:4321).

## Environment variables

| Variable             | Used for                               |
| -------------------- | -------------------------------------- |
| `PUBLIC_CAPTCHA_KEY` | Cloudflare Turnstile site key (client) |
| `CAPTCHA_SECRET`     | Turnstile secret for verifying tokens  |
| `RESEND_API_KEY`     | Sending contact form mails via Resend  |
| `EMAIL_SENDER`       | Sender address of contact form mails   |
| `EMAIL_RECIPIENT`    | Recipient of contact form mails        |

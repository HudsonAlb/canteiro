# Canteiro

An app built on the official [Payload ecommerce template](https://github.com/payloadcms/payload/tree/3.x/templates/ecommerce).

This repository is a fork of [payloadcms/payload](https://github.com/payloadcms/payload). Canteiro lives in this folder (`templates/ecommerce`); the rest of the repository is Payload's own code. Payload is MIT licensed, copyright Payload CMS, LLC. See `LICENSE.md` at the root.

## Run it

You need the Node version in `package.json` (`engines`), pnpm and MongoDB.

```bash
cp .env.example .env   # then set your own secrets
pnpm install
pnpm dev
```

Open `http://localhost:3000/admin` and create the first user, who becomes the admin.

Seeding from the admin panel **erases the database** and creates a demo customer with a known password. Use it only on a local machine.

## Tests

```bash
pnpm test:int
pnpm test:e2e
```

The checkout tests read the card from `E2E_CARD_NUMBER`. Use a test card from the Stripe docs, never a real one.

## Privacy

- Real secrets go only in `.env`, which git ignores. `.env.example` has placeholders.
- Payload telemetry is off in `src/payload.config.ts`. Next.js telemetry is off when `NEXT_TELEMETRY_DISABLED=1` is set, as in `.env.example`.
- Order access links are not written to the logs. Until an email adapter is configured, Payload logs the recipient and subject of each email, so set one before using real addresses.
- Use made-up data only. No real customers, companies or payments.

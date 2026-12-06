# AuraLab student site (Next.js)

Marketing and sign-up site for AuraLab. Phase 1: students pick a plan, pay by bank transfer and send the receipt on WhatsApp. Phase 2: payment gateway.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit these first
- `lib/site.ts`: domain, WhatsApp number, bank details, Play Store link, prices, plan features, streams, FAQ (all TODO items).
- `.env.local` (optional): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_PLAY_STORE_URL`, `REGISTRATION_WEBHOOK_URL`.
- `app/privacy`, `app/terms`: real text (the Play Store needs a privacy policy).

## Sign-ups
`POST /api/register` validates the form and sends it to `REGISTRATION_WEBHOOK_URL` (Google Sheet via Apps Script, Make, Zapier, or a new endpoint on your API). Without it, sign-ups are only logged: fine for a demo, not for launch. Each sign-up gets a reference like `AL-3F9A1C`, shown to the student and included in the WhatsApp message.
When you activate a student, set Clerk `publicMetadata.stream` (and the plan) for their email, as the app expects.

## App screens
The phones are built in code from the app's real tokens and mock data (`components/phone/`). To use real screenshots instead: run `npm run web:mock` in the app, capture the screens at 390x844, save as `public/screens/home.png` etc. and swap the `PhoneFrame` children for `<Image>`.

## Phase 2 (payment gateway)
In `app/api/register/route.ts`: create the order, return the checkout URL, mark the registration paid from the gateway webhook. The "Pay online with card" button in `components/JoinFlow.tsx` is already in place (disabled).

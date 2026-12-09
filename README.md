# Awign — Japan onboarding site

Japanese-first (JA / EN) training and onboarding page for the household egocentric video programme in Japan. Built from the LATAM site (same structure, design and scripts).

Static HTML/CSS/JS. No build step. Deploy as its own Vercel project so the LATAM site stays untouched.

## What changed from LATAM

- Languages: Japanese (default) and English. Portuguese and Spanish removed.
- WhatsApp replaced by a LINE Official Account button (green LINE button).
- Japan copy: household tasks only, privacy rules for homes (family, mail, nameplates), head mount reimbursed after 20 approved hours, tax FAQ.
- Privacy Policy and Terms of Use written as formal Japanese legal text (APPI, Freelance Act, Civil Code standard terms, Consumer Contract Act, Act on Specified Commercial Transactions), with an English reference translation. Have a Japanese lawyer review them before launch.
- Font: Noto Sans JP added.

## "Coming soon" (準備中) — fill these in `i18n.js` → `CONFIG`

| Key | What to put | Until then the page shows |
|---|---|---|
| `GAS_URL` | Google Apps Script web-app URL that saves sign-ups to a Google Sheet (ends in `/exec`). Set-up: [`apps-script/README.md`](apps-script/README.md) | Form still works and shows LINE, but sign-ups are not saved anywhere |
| `ORG_CODE` | Japan Minute organization code (from the Fusion team) | 組織コード：準備中 |
| `COMMUNITY_URL` | LINE Official Account add-friend link (`https://lin.ee/...`) | Grey "LINE公式アカウント（準備中）" button |
| `RATE_JPY` | Pay per approved hour in yen, e.g. `1500` | 「○○円」 in the first hero card |
| `PAY_ACCOUNTS` | Payout options, e.g. `[{ name: "銀行振込", preferred: true }]` | お支払い方法：準備中 |
| `SOCIAL` | Instagram / X links for the Japan account | Icons hidden |

Also still marked 準備中 in the copy (`ja` / `en` blocks): hourly rate, minimum payout, head-mount reimbursement cap, Japanese versions of the two main videos. Search `準備中` and `coming soon` to find them.

## Sign-up form → LINE

Every LINE button (header, hero 「参加登録する」, start box, payments, footer) opens a short sign-up form instead of LINE. Only after the form is sent does the visitor see the add-friend button (opens LINE on phones) and the QR code (`CONFIG.LINE_QR`, shown on computers). A visitor who has already signed up goes straight to the LINE step next time (stored in the browser). Linking to `/#join` opens the form directly, which is handy for ads.

The form never asks for a phone number or LINE ID. Submissions go to `CONFIG.GAS_URL`; the script is in `apps-script/Code.gs`.

## Videos

Same files as LATAM. The hero and Minute walkthrough use the English recordings until Japanese-subtitled versions exist; swap paths in `CONFIG.VIDEO`.

## Local

```bash
npx serve .
```

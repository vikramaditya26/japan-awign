# Sign-up form → Google Sheet (Apps Script)

The website's 参加登録 form posts each sign-up to a Google Apps Script web app, which adds a row to a Google Sheet. Nothing else is needed: no server and no extra HTML. The form itself lives on the site (`script.js`).

## Set up (about 5 minutes)

1. Create a new Google Sheet in the Google account that should own the data, for example "Awign Japan 参加登録".
2. In the sheet, open **Extensions → Apps Script**.
3. Delete everything in `Code.gs`, paste the whole of [`Code.gs`](Code.gs) from this folder, and click **Save**.
4. Optional: put an email address in `NOTIFY_EMAIL` to get an email for every sign-up.
5. In the function menu at the top, choose **testSetup** and click **Run**. Google asks for permission: choose your account, then **Advanced → Go to (project name) → Allow**. A tab called `Signups` with a header row appears in the sheet.
6. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Description: `Awign Japan signups`
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
8. Open the URL in a browser. It should show `{"ok":true,"service":"awign-japan-signups"}`.
9. Paste the URL into `GAS_URL` in `i18n.js` → `CONFIG` (or send it to Claude to add), then redeploy the site.

## Changing the script later

Edit the code, then **Deploy → Manage deployments → (pencil) → Version: New version → Deploy**. This keeps the same URL. Making a "New deployment" instead creates a new URL, which would then have to go into `GAS_URL` again.

## What gets saved

One row per sign-up: time received (JST), name, email, prefecture, age band, phone model, head-mount status, how they heard about us, consent and the version of the Terms/Privacy Policy agreed to, page language, which button they pressed, UTM tags from the ad link, and a `重複メール` flag when the email has signed up before. The `対応状況` column starts as 未対応 for the team to update.

No phone numbers or LINE IDs are collected.

## Notes

- "Who has access: Anyone" only lets people send data to the script. It does not let anyone read the sheet. Keep the sheet itself shared only with the team.
- The browser can't read the script's reply (Apps Script doesn't allow that across sites), so the site shows the LINE step once the request reaches Google. The script still rejects empty or bot submissions.
- Under the Privacy Policy, sign-up data is kept for up to 3 years after the last contact. Delete old rows accordingly, and delete a person's row if they ask.

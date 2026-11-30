# Contact form → Google Apps Script

This replaces the Make.com webhook. The Next.js server action posts the lead to
an Apps Script Web App, which emails the clinic, confirms to the patient, and
optionally logs the lead to a Google Sheet.

## 1. Create the destination

1. Create a Google Sheet named `Noble Health Leads`.
2. Open **Extensions → Apps Script**.
3. Replace the default code with `contact.gs` from this folder.

## 2. Configure script properties

In Apps Script: **Project Settings → Script properties**, add:

| Key | Value |
|---|---|
| `CONTACT_SECRET` | a long random string |
| `NOTIFY_EMAILS` | `email1@dominio.com, email2@dominio.com, email3@dominio.com` |
| `NOTIFY_EMAIL` | fallback de un solo correo |
| `SHEET_ID` | the Sheet ID from its URL (optional) |

## 3. Deploy the Web App

1. **Deploy → New deployment → Web app**.
2. Execute as: **Me**.
3. Who has access: **Anyone**.
4. Copy the `/exec` URL.

## 4. Configure the site

Add these environment variables in Vercel (and `.env.local` for development):

```bash
GOOGLE_APPS_SCRIPT_URL="https://script.google.com/macros/s/XXXX/exec"
APPS_SCRIPT_SECRET="the same random string"
```

Remove the old `MAKE_WEBHOOK_URL` once the new flow is verified.

## 5. Test

Submit the form on `/contact` and confirm:

- [ ] the clinic receives the email at every address in `NOTIFY_EMAILS`;
- [ ] the patient receives the confirmation;
- [ ] the row appears in the Sheet (if `SHEET_ID` is set);
- [ ] a marketing/SEO pitch in the message is rejected before sending.

## Quotas

Consumer Gmail accounts allow roughly 100 recipient emails per day through
`MailApp`; Google Workspace allows about 1,500. If the clinic expects more,
move sending to a Workspace account or a transactional provider.

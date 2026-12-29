# Enquiry integration

The React form posts JSON to `/api/enquiry`. The Node handler validates the fields and forwards them to the Apps Script URL configured on the server. It reports success only when the script returns JSON with `success: true`.

## Google setup

1. Open the Apps Script project associated with your web app. Review `integrations/google-apps-script.gs` and add its handler to the project, replacing any existing `doPost` as appropriate.
2. Ensure the script account can edit the specified spreadsheet and authorize spreadsheet and email access.
3. Deploy a new web app version that runs as the owner and is accessible to the website server. If the deployment URL changes, update `GOOGLE_SHEETS_SCRIPT_URL` in the server environment.
4. The provided handler writes to the `Enquiries` tab, creating it if needed, and emails the business address. If email delivery fails after the row is written, the request reports failure. Check the sheet before retrying to avoid a duplicate.

## Local development

Run `npm install`, then `npm run dev` and open `/contact` on the displayed local address. Submit a test enquiry and check the Enquiries tab and business inbox. The test sends an actual email.

The existing `.env.local` holds the server-side URL and is ignored by Git. For hosting, set the same environment variable on the server. The production server requires Node.js 24 or newer. Run `npm run build` followed by `npm start`. A static-only host cannot run the API handler.

Run `npm run lint` and `npm run build` for the project checks.

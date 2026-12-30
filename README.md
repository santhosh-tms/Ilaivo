# Ilaivo — complete MERN food-delivery project

React + Vite customer website, Express API and MongoDB persistence.

## Included
- Public homepage showing kitchens; each kitchen opens its own menu page.
- Customer signup/login and separate customer sessions.
- Customer authentication required to add dishes to the bag, open the bag, checkout/place orders, and submit reviews.
- Pending add-to-bag action resumes after successful login.
- Account profile and customer-specific order history.
- Order lookup and tracking page with Google Maps driver marker/route when GPS is being shared.
- Admin email/password login at `/kitchen`; signed admin session expires after 8 hours.
- Admin order list with customer contact, items, quantities, delivery address, total and status updates.
- Admin GPS sharing controls in the dashboard (available in the admin-upgrade UI when included); API validates and stores coordinates.
- Customer password reset API with 30-minute reset-token expiry; delivery requires a configured webhook.
- Validation, rate limits, CORS allowlist and separated customer/admin authorization.

## Requirements and startup (Windows PowerShell)
1. Install Node.js 18+.
2. Extract the ZIP and open the `ilaivo-mern-complete` folder in VS Code.
3. Run:

```powershell
npm install
Copy-Item .env.example .env
```

4. Edit `.env` and set at least `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH`.
5. Start the app:

```powershell
npm run dev
```

Open `http://localhost:5173`. Backend health check: `http://localhost:5000/api/health`.

## Create or reset the admin password
The server stores only a salted scrypt hash; it cannot show/recover the old plaintext password. To set a new password, open PowerShell in the project root and run the following, replacing the sample password with a new private password:

```powershell
node -e "const c=require('crypto');const p=process.argv[1];const s=c.randomBytes(16).toString('hex');console.log(s+':'+c.scryptSync(p,s,64).toString('hex'))" "YOUR_NEW_STRONG_PASSWORD"
```

Copy the printed `salt:hash` into `.env` as `ADMIN_PASSWORD_HASH=...`. Set `ADMIN_EMAIL=ilaivoorders@gmail.com`, save `.env`, and restart `npm run dev`. Do not paste the password or hash into chat or commit `.env`.

Generate a JWT secret with:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Put the result in `JWT_SECRET`. The admin dashboard login is `http://localhost:5173/kitchen`. After its 8-hour session expires, sign in again with the same email and password.

## MongoDB
Create a MongoDB Atlas cluster and database user, allow the development machine IP in Network Access, then place the connection string in `MONGODB_URI`. URL-encode special characters in the database password. Keep the `.env` file private. The app is designed to fail startup if a configured MongoDB connection cannot be established; do not rely on temporary memory storage for production.

## Google Maps
Enable Maps JavaScript API, Routes API and Geocoding API in Google Cloud, configure billing, and create a browser key restricted by HTTP referrer. Set `VITE_GOOGLE_MAPS_API_KEY` in the root `.env`. Allow `http://localhost:5173/*` for local development and your production domain when deployed. Restart Vite after changing the key. Browser GPS requires user permission and HTTPS in production.

## Customer password reset
The API exposes `POST /api/auth/password-reset/request` and `POST /api/auth/password-reset/complete`. Reset tokens expire after 30 minutes. Configure `PASSWORD_RESET_WEBHOOK` to a trusted HTTPS service that accepts `{email,url,expiresInMinutes}` and sends the reset link to the customer. Without that webhook, the request is accepted but no reset email is delivered. Customer reset is separate from admin password reset.

## Email/SMS notifications
`ADMIN_EMAIL` is the admin dashboard login identity. `ADMIN_NOTIFICATION_EMAIL` is where new-order emails are delivered. SMTP sender credentials are configured with `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`. For Gmail, use a Google App Password, not the normal account password. Twilio settings are optional.

## Git safety
`.env` is ignored by Git. Commit `.env.example` only; never commit real database credentials, API keys, SMTP passwords, admin hashes or JWT secrets.

## Important deployment notes
- Replace sample kitchen/menu data and illustrative images/prices with verified business data before accepting real orders.
- Checkout records the selected payment preference; a real payment gateway is not included.
- GPS tracking is browser-based and only updates while the driver device keeps the page open and shares location.
- Configure HTTPS, production CORS origins, MongoDB backups, API-key restrictions and monitoring before launch.
- This package has not been tested against your live MongoDB, Google Cloud, SMTP, SMS or deployed domain. Configure and test those services separately.

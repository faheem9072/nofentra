# Nofentra — Cloudflare Pages, Firebase & Razorpay Setup Guide

Follow these steps to connect **nofentra.com** on **Cloudflare Pages** (unlimited static bandwidth + Edge Functions under `/functions/api/`), Firebase Firestore + Authentication, and server-verified Razorpay payments.

---

## 1. Cloudflare Pages Build & Deployment Settings

1. Log in to **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**.
2. Select repository **`faheem9072/nofentra`** (`main` branch).
3. Set the build configuration:
   - **Project name:** `nofentra`
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave completely empty)*
   - **Build output directory:** `/` *(or `.`)*
   - **Root directory:** *(leave empty)*
4. Click **Save and Deploy**.
5. After the first deploy finishes, connect your custom domain under **Custom domains -> Set up a custom domain -> `nofentra.com`** (and `www.nofentra.com` if desired).
   - Static caching (`_headers`) and Pages Functions routing (`_routes.json`) are already configured automatically in the repository root.

---

## 2. Environment Variables & Secrets (Cloudflare Pages Dashboard)

Go to your Pages project -> **Settings -> Variables and Secrets** -> **Add** (add to **Production**, and optionally **Preview**). Never commit secret values to GitHub.

### A. Firebase Web App Config *(Type: Plaintext / Variable)*
From **Firebase Console -> Project Settings -> General -> Your Apps (Web App)** — served cleanly to the browser by `/api/public-config`:
- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN` (e.g. `nofentra-prod.firebaseapp.com`)
- `FIREBASE_PROJECT_ID` (e.g. `nofentra-prod`)
- `FIREBASE_STORAGE_BUCKET` (e.g. `nofentra-prod.appspot.com`)
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`

### B. Firebase Service Account *(Server-Side Only — Click **Encrypt** for Secret!)*
From **Firebase Console -> Project Settings -> Service Accounts -> Generate New Private Key**:
- `FIREBASE_PROJECT_ID` *(same Project ID above)*
- `FIREBASE_CLIENT_EMAIL` *(from JSON key `"client_email"`)*
- `FIREBASE_PRIVATE_KEY` **(Encrypt as Secret — copy full `"private_key"` value including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`)**

### C. Razorpay Payments & Webhook *(From Razorpay Dashboard -> Account & Settings)*
- `RAZORPAY_KEY_ID` *(API Key ID — Plaintext or Encrypted, sent to Checkout modal)*
- `RAZORPAY_KEY_SECRET` **(Click Encrypt — strictly server-side only)**
- `RAZORPAY_WEBHOOK_SECRET` **(Click Encrypt — strictly server-side only)**

> **Important:** After adding or updating any environment variable/secret in Cloudflare Pages, trigger a new deployment (**Deployments -> Retry deployment**) so Pages Functions pick up the new bindings.

---

## 3. Firebase Firestore, Security Rules & Admin Login

1. **Enable Firestore Database** in **Firebase Console -> Firestore Database** (Production mode).
2. **Deploy Security Rules & Indexes** from your local machine (`firestore.rules` & `firestore.indexes.json`):
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add   # select your Firebase project
   firebase deploy --only firestore
   ```
   What `firestore.rules` enforces:
   - `products/*` & `config/*`: public read for storefront shoppers; **only authenticated admins** can create/update/delete.
   - `orders/*`: **admin read/update/delete only**; client creation is disabled (`allow create: if false`) so orders are written strictly by verified `/api/*` Cloudflare Pages Functions.
   - `admins/*`: locked from client writes (`allow write: if false`).
3. **Create Admin Account:**
   - Open **Firebase Console -> Authentication -> Sign-in method -> Enable Email/Password**.
   - Go to **Authentication -> Users -> Add User** (e.g. `admin@nofentra.com`) and copy the **User UID**.
4. **Authorize Admin UID in Firestore:**
   - Open **Firestore Database -> Start collection -> Collection ID: `admins`**.
   - **Document ID:** paste the exact **User UID** from step 3.
   - Field: `role` = `"admin"` (string) -> **Save**.
5. **Upload Catalog to Firestore:**
   - Visit `https://nofentra.com/admin.html`, sign in with your Admin email & password, and click **Sync Catalog to Firestore** in the left sidebar to seed all `222` products and store settings.

---

## 4. Razorpay Webhook URL

1. Go to **Razorpay Dashboard -> Account & Settings -> Webhooks -> + Add New Webhook**.
2. **Webhook URL:** `https://nofentra.com/api/razorpay-webhook`
3. **Secret:** Paste the exact secret saved in `RAZORPAY_WEBHOOK_SECRET`.
4. **Active Events:** Select:
   - `payment.captured`
   - `order.paid`
   - `payment.failed`

---

## 5. Cloudflare Security & Performance Checklist

- `_headers` automatically serves:
  - `Cache-Control: public, max-age=31536000, immutable` on `/product-images/*` and `/assets/*`
  - `Cache-Control: public, max-age=60, stale-while-revalidate=300` on `/products.json`
  - `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `Referrer-Policy: strict-origin-when-cross-origin` on `/*`
- `_routes.json` limits Pages Functions invocations strictly to `/api/*` (zero unnecessary Worker charges on static pages/images).
- In **Cloudflare Dashboard -> Security -> Bots**, enable **Bot Fight Mode**, and under **SSL/TLS**, set mode to **Full (strict)** with **Always Use HTTPS**.

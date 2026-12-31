# Nofentra — Cloudflare Deployment, Firebase & Razorpay Setup Guide

This repository supports **Cloudflare Workers Builds (`npx wrangler deploy` with Static Assets)** via `wrangler.jsonc` + `worker.js`, as well as **Cloudflare Pages** (`/functions/api/*`).

---

## 1. Cloudflare Deployment Settings

1. In **Cloudflare Dashboard -> Workers & Pages -> `nofentra` -> Settings -> Build**:
   - **Build command:** *(empty / None)*
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/`
2. Click **Deployments -> Retry deployment** (or push to `main`).
3. After deployment succeeds, open the **Domains** tab (visible at the top of your `nofentra` Worker page) and add **`nofentra.com`** (remove it from Vercel first if still attached there).
   - Static asset caching (`_headers`) and public-file exclusions (`.assetsignore`) are already configured. Static asset requests are served directly by Cloudflare CDN with free unlimited bandwidth, and only `/api/*` invokes `worker.js`.

---

## 2. Environment Variables & Secrets (Cloudflare Dashboard)

Open **`nofentra` -> Settings -> Variables and Secrets -> + Add**:

### A. Firebase Web App Config *(Type: Text / Variable)*
From **Firebase Console -> Project Settings -> General -> Your Apps (Web App)** — served cleanly to the browser by `/api/public-config`:
- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN` (e.g. `nofentra-prod.firebaseapp.com`)
- `FIREBASE_PROJECT_ID` (e.g. `nofentra-prod`)
- `FIREBASE_STORAGE_BUCKET` (e.g. `nofentra-prod.appspot.com`)
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`

### B. Firebase Service Account *(Server-Side Only — Type: Secret / Encrypt!)*
From **Firebase Console -> Project Settings -> Service Accounts -> Generate New Private Key**:
- `FIREBASE_PROJECT_ID` *(same Project ID above)*
- `FIREBASE_CLIENT_EMAIL` *(from JSON key `"client_email"`)*
- `FIREBASE_PRIVATE_KEY` **(Encrypt as Secret — full `"private_key"` string including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`)**

### C. Razorpay Payments & Webhook *(From Razorpay Dashboard -> Account & Settings)*
- `RAZORPAY_KEY_ID` *(Text or Secret)*
- `RAZORPAY_KEY_SECRET` **(Encrypt as Secret)**
- `RAZORPAY_WEBHOOK_SECRET` **(Encrypt as Secret)**

> After adding or updating any variable/secret, Cloudflare automatically creates a new version or deploy so `worker.js` picks up the bindings.

---

## 3. Firebase Firestore, Security Rules & Admin Login

1. **Enable Firestore Database** in **Firebase Console -> Firestore Database** (Production mode).
2. **Deploy Security Rules & Indexes** (`firestore.rules` & `firestore.indexes.json`):
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add
   firebase deploy --only firestore
   ```
3. **Create Admin Account:**
   - **Firebase Console -> Authentication -> Sign-in method -> Enable Email/Password**.
   - **Authentication -> Users -> Add User** (e.g. `admin@nofentra.com`) -> copy **User UID**.
4. **Authorize Admin UID in Firestore:**
   - **Firestore Database -> Start collection -> `admins`** -> Document ID = `<User UID>` -> field `role`: `"admin"`.
5. **Upload All 222 Products to Firestore:**
   - Open `https://nofentra.com/admin.html`, sign in, and click **Sync Catalog to Firestore**.

---

## 4. Razorpay Webhook URL

1. **Razorpay Dashboard -> Account & Settings -> Webhooks -> + Add New Webhook**:
   - **Webhook URL:** `https://nofentra.com/api/razorpay-webhook`
   - **Secret:** exact value of `RAZORPAY_WEBHOOK_SECRET`
   - **Active Events:** `payment.captured`, `order.paid`, `payment.failed`

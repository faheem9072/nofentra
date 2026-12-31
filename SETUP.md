# Nofentra Cloud Database, Authentication & Payment Setup

Follow these steps once to connect Firebase Firestore, Firebase Admin Authentication, Razorpay server-verified payments, and Cloudflare CDN/security on Vercel (`nofentra.com`).

---

## 1. Environment Variables (Set in Vercel Dashboard -> Settings -> Environment Variables)

Keep all secret keys in Vercel Environment Variables only (**never** commit them to GitHub or client files).

### A. Firebase Web App Config (served cleanly by `/api/public-config`)
Find these in **Firebase Console -> Project Settings -> General -> Your Apps (Web App)**:
- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN` (e.g. `nofentra-prod.firebaseapp.com`)
- `FIREBASE_PROJECT_ID` (e.g. `nofentra-prod`)
- `FIREBASE_STORAGE_BUCKET` (e.g. `nofentra-prod.appspot.com`)
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`

### B. Firebase Service Account (Server-Side Only — Vercel Serverless Functions)
Generate in **Firebase Console -> Project Settings -> Service Accounts -> Generate New Private Key**:
- `FIREBASE_PROJECT_ID` *(same Project ID above)*
- `FIREBASE_CLIENT_EMAIL` *(from JSON key `"client_email"`)*
- `FIREBASE_PRIVATE_KEY` *(from JSON key `"private_key"` — keep `\n` line breaks intact)*

### C. Razorpay Payments & Webhook Security
Find these in **Razorpay Dashboard -> Account & Settings -> API Keys** and **Webhooks**:
- `RAZORPAY_KEY_ID` *(public key ID, safe for checkout modal)*
- `RAZORPAY_KEY_SECRET` **(SECRET — server only)**
- `RAZORPAY_WEBHOOK_SECRET` **(SECRET — server only)**

After adding these variables in Vercel, click **Redeploy** so serverless functions pick them up.

---

## 2. Firebase Firestore, Security Rules & First Admin Account

1. **Enable Firestore Database** in **Firebase Console -> Firestore Database** (Production mode).
2. **Deploy Security Rules & Indexes** included in this repo (`firestore.rules` & `firestore.indexes.json`):
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add   # select your Firebase project
   firebase deploy --only firestore
   ```
   What `firestore.rules` enforces:
   - `products/*` & `config/*`: public read for storefront visitors; **only authenticated admins** can create/update/delete.
   - `orders/*`: **admin read/update/delete only**; client creation is blocked (`allow create: if false`) so orders can only be created via verified Vercel serverless functions (`/api/create-razorpay-order` and `/api/submit-order`).
   - `admins/*`: locked from client writes (`allow write: if false`).
3. **Create Admin Login User:**
   - Go to **Firebase Console -> Authentication -> Sign-in method -> Enable Email/Password**.
   - Go to **Authentication -> Users -> Add User** (e.g. `admin@nofentra.com`) and copy the **User UID**.
4. **Authorize Admin UID in Firestore:**
   - Open **Firestore Database -> Start collection -> Collection ID: `admins`**.
   - **Document ID**: paste the exact **User UID** from step 3.
   - Add a field: `role`: `"admin"` (string) and save.
5. **Initial Catalog Seed:**
   - Open `https://nofentra.com/admin.html`, sign in with your admin email & password, and click **Sync Catalog to Firestore** in the left panel to upload all 222 products & settings into Cloud Firestore.

---

## 3. Razorpay Webhook Setup

1. Go to **Razorpay Dashboard -> Account & Settings -> Webhooks -> + Add New Webhook**.
2. **Webhook URL:** `https://nofentra.com/api/razorpay-webhook`
3. **Secret:** Set a strong secret and copy the exact value into Vercel's `RAZORPAY_WEBHOOK_SECRET` env var.
4. **Active Events:** Select:
   - `payment.captured`
   - `order.paid`
   - `payment.failed`

---

## 4. Cloudflare DNS, CDN & Security Setup (Recommended)

1. Point your domain `nofentra.com` DNS in Cloudflare to Vercel:
   - Wait for Cloudflare proxy (Orange Cloud) after SSL is active in Vercel (`SSL/TLS mode: Full (strict)`).
2. Add **Cache Rules** in Cloudflare:
   - Cache `/product-images/*` and `/assets/*` (WebP images already send `Cache-Control: public, max-age=31536000, immutable` from `vercel.json`).
   - **Bypass cache** for `/api/*` and `/admin.html`.
3. Enable **Bot Fight Mode** & **Always Use HTTPS**.

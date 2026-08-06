# Siddhivinayak Distributors — Complete Deployment Guide

## Architecture Overview

```
Frontend (Next.js 16)  →  Vercel
Backend (Express.js)   →  Render
Database               →  lowdb JSON (persisted in Render disk)
```

---

## Part 1 — Environment Variables Reference

### Frontend — `.env.local` (local) or Vercel Dashboard (production)

| Variable | Value | Required? |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `https://your-backend.onrender.com/api` | **REQUIRED** |

> Local development: `NEXT_PUBLIC_API_URL=http://localhost:5000/api`

---

### Backend — `server/.env` (local) or Render Environment Variables (production)

| Variable | Example Value | Required? | Notes |
|---|---|---|---|
| `PORT` | `5000` | **REQUIRED** | Render sets this automatically |
| `NODE_ENV` | `production` | **REQUIRED** | Set to `production` on Render |
| `CLIENT_URL` | `https://your-frontend.vercel.app` | **REQUIRED** | Your Vercel frontend URL (for CORS) |
| `JWT_SECRET` | `a-long-random-secret-min-32-chars` | **REQUIRED** | ⚠️ **CHANGE BEFORE PRODUCTION** |
| `JWT_EXPIRE` | `1d` | **REQUIRED** | Access token expiry |
| `REFRESH_TOKEN_SECRET` | `another-long-random-secret` | **REQUIRED** | ⚠️ **CHANGE BEFORE PRODUCTION** |
| `REFRESH_TOKEN_EXPIRE` | `7d` | **REQUIRED** | Refresh token expiry |
| `DEFAULT_ADMIN_EMAIL` | `admin@siddhivinayak.com` | **REQUIRED** | Auto-created on first server start |
| `DEFAULT_ADMIN_PASSWORD` | `Admin@123456` | **REQUIRED** | ⚠️ **CHANGE AFTER FIRST LOGIN** |
| `DEFAULT_ADMIN_NAME` | `Admin` | Optional | Admin display name |
| `SMTP_HOST` | `smtp.gmail.com` | Optional | Email notifications |
| `SMTP_PORT` | `587` | Optional | |
| `SMTP_USER` | `siddhivinayak77d@gmail.com` | Optional | Gmail address |
| `SMTP_PASS` | `xxxx xxxx xxxx xxxx` | Optional | Gmail App Password |
| `EMAIL_FROM` | `"Siddhivinayak Distributors" <email>` | Optional | |
| `ADMIN_NOTIFICATION_EMAIL` | `siddhivinayak77d@gmail.com` | Optional | Who gets enquiry alerts |
| `CLOUDINARY_CLOUD_NAME` | `your_cloud_name` | Optional | For product image uploads |
| `CLOUDINARY_API_KEY` | `123456789` | Optional | |
| `CLOUDINARY_API_SECRET` | `your_secret` | Optional | |

> **Note:** Email and Cloudinary are optional. If SMTP is not configured, emails are silently skipped. Product images are stored on Render's filesystem if Cloudinary is not used.

---

## Part 2 — Frontend Deployment on Vercel

### Step 1: Push to GitHub
Ensure your repository is at: `https://github.com/AnushkaPandey12917/Siddhivinayak-Distributor`

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import from GitHub: `AnushkaPandey12917/Siddhivinayak-Distributor`
3. **Framework Preset**: `Next.js` (auto-detected)
4. **Root Directory**: `.` (project root — NOT the `server/` folder)
5. **Build Command**: `npm run build` (auto-detected)
6. **Output Directory**: `.next` (auto-detected)
7. **Node.js Version**: `18.x` or `20.x`

### Step 3: Add Environment Variables on Vercel
In Vercel → Project Settings → **Environment Variables**, add:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://your-backend-name.onrender.com/api` |

> Add this to **Production**, **Preview**, and **Development** environments.

### Step 4: Deploy
Click **Deploy**. Vercel will build and deploy. You'll get a URL like `https://siddhivinayak-distributor.vercel.app`.

---

## Part 3 — Backend Deployment on Render

### Step 1: Create a Render Account
Go to [render.com](https://render.com) and sign in.

### Step 2: New Web Service
1. Click **New** → **Web Service**
2. Connect your GitHub: `AnushkaPandey12917/Siddhivinayak-Distributor`
3. Configure:

| Setting | Value |
|---|---|
| **Name** | `siddhivinayak-backend` |
| **Root Directory** | `server` |
| **Environment** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |
| **Node Version** | `20` |

### Step 3: Add Environment Variables on Render
In Render → Service → **Environment**, add:

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `CLIENT_URL` | `https://your-frontend.vercel.app` ← your Vercel URL |
| `JWT_SECRET` | *(generate a strong random secret)* |
| `JWT_EXPIRE` | `1d` |
| `REFRESH_TOKEN_SECRET` | *(generate another strong random secret)* |
| `REFRESH_TOKEN_EXPIRE` | `7d` |
| `DEFAULT_ADMIN_EMAIL` | `admin@siddhivinayak.com` |
| `DEFAULT_ADMIN_PASSWORD` | `Admin@123456` |
| `DEFAULT_ADMIN_NAME` | `Admin` |
| `SMTP_HOST` | `smtp.gmail.com` *(optional)* |
| `SMTP_PORT` | `587` *(optional)* |
| `SMTP_USER` | `siddhivinayak77d@gmail.com` *(optional)* |
| `SMTP_PASS` | *(your Gmail App Password — optional)* |
| `EMAIL_FROM` | `"Siddhivinayak Distributors" <siddhivinayak77d@gmail.com>` *(optional)* |
| `ADMIN_NOTIFICATION_EMAIL` | `siddhivinayak77d@gmail.com` *(optional)* |

> **⚠️ IMPORTANT — Render Free Tier Disk Persistence:**  
> On Render's **free tier**, the disk resets on each redeploy (data files in `server/data/` are lost).  
> Solution: **Upgrade to Render Starter Plan ($7/month)** and add a **Persistent Disk** of 1 GB mounted at `/opt/render/project/src/server/data`.  
> OR: The seeder auto-recreates all data including the admin user on every cold start, so the admin login always works. Products/clients/testimonials seeded from seeder will be restored automatically.

### Step 4: Deploy
Click **Create Web Service**. Render will build and start your Express server. You'll get a URL like `https://siddhivinayak-backend.onrender.com`.

### Step 5: Update Frontend
Once you have your Render URL, update the Vercel environment variable:
- `NEXT_PUBLIC_API_URL` = `https://siddhivinayak-backend.onrender.com/api`

Then trigger a **Redeploy** on Vercel.

---

## Part 4 — Connecting Frontend to Backend

```
Frontend page (Vercel)  ──[NEXT_PUBLIC_API_URL]──►  Backend API (Render)
                                                         │
                                                   CORS: CLIENT_URL
```

The `CLIENT_URL` variable on Render must **exactly match** your Vercel domain, e.g.:
- `CLIENT_URL=https://siddhivinayak-distributor.vercel.app`

If you have a custom domain on Vercel, use that instead.

---

## Part 5 — Post-Deployment Checklist

- [ ] Backend health check: `https://your-backend.onrender.com/api/health` → should return `{"status":"UP"}`
- [ ] Frontend loads: `https://your-frontend.vercel.app` → homepage visible
- [ ] Products page shows 8+ products
- [ ] Clients page shows 18+ clients
- [ ] Admin login works: `/admin/login` with `admin@siddhivinayak.com` / `Admin@123456`
- [ ] Admin dashboard loads stats
- [ ] Contact form submits successfully
- [ ] Enquiry modal works on products page
- [ ] ⚠️ Change admin password after first login
- [ ] ⚠️ Change JWT_SECRET and REFRESH_TOKEN_SECRET to production secrets

---

## Part 6 — Generating Strong Secrets

Run this in any terminal to generate random secrets:

```bash
# Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Or use: [https://generate-secret.vercel.app/64](https://generate-secret.vercel.app/64)

---

## Part 7 — Gmail App Password Setup (for Email)

1. Enable 2-Factor Authentication on your Gmail account
2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Create an App Password for "Mail" → "Windows Computer"
4. Copy the 16-character password
5. Set it as `SMTP_PASS` environment variable

---

## Summary: Commands Reference

### Local Development

```bash
# Terminal 1 — Backend
cd server
node server.js
# Runs on http://localhost:5000

# Terminal 2 — Frontend
npm run dev
# Runs on http://localhost:3000
```

### Production Build Check (Frontend)

```bash
npm run lint        # 0 errors expected
npx tsc --noEmit    # 0 type errors expected
npm run build       # All 16 pages compile
```

### Backend Production

```bash
# No build step needed for backend
# Render runs: node server.js
```

---

## Architecture Decision Notes

- **No MongoDB required**: The backend uses `lowdb` (JSON file persistence). This eliminates the need for a MongoDB Atlas account or any database setup.
- **Data survival on Render free tier**: The seeder auto-seeds all data (categories, products, clients, testimonials, admin user) on every cold start, so losing disk state on redeploy is gracefully handled.
- **Production upgrade path**: To use a real MongoDB database later, swap `server/config/db.js` back to Mongoose + MongoDB Atlas. All controllers are already written with Mongoose-compatible API.

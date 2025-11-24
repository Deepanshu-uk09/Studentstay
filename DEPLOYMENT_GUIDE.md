# Free Domain & Deployment Guide

## Free Domain Options

### 1. **Freenom** (Free .tk, .ml, .ga, .cf domains)
- Website: https://www.freenom.com
- Completely free domains
- Good for testing and small projects
- Note: Some limitations on free domains

### 2. **Free Subdomains from Hosting Providers**
Most hosting platforms provide free subdomains:

#### **Vercel** (Recommended for React apps)
- Free subdomain: `yourproject.vercel.app`
- Custom domain support
- Automatic HTTPS
- Website: https://vercel.com

#### **Netlify**
- Free subdomain: `yourproject.netlify.app`
- Custom domain support
- Website: https://www.netlify.com

#### **Render**
- Free subdomain: `yourproject.onrender.com`
- Website: https://render.com

#### **Railway**
- Free subdomain: `yourproject.railway.app`
- Website: https://railway.app

## Recommended Deployment Setup

### Option 1: Vercel (Frontend) + Railway (Backend) - FREE

#### Frontend Deployment (Vercel)
1. Push your code to GitHub
2. Go to https://vercel.com
3. Sign up with GitHub
4. Click "New Project"
5. Import your repository
6. Configure:
   - Framework Preset: Vite
   - Root Directory: `stay-path-finder-main`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
7. Add Environment Variable:
   - `VITE_API_URL` = Your backend URL (from Railway)
8. Deploy!

**You'll get:** `yourproject.vercel.app`

#### Backend Deployment (Railway)
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Set root directory to: `server`
6. Railway will auto-detect Node.js
7. Add environment variable:
   - `PORT` = 3001 (or let Railway assign)
8. Deploy!

**You'll get:** `yourproject.up.railway.app`

#### Update Frontend Environment
After backend deploys, update Vercel environment variable:
- `VITE_API_URL` = `https://yourproject.up.railway.app/api`

### Option 2: Netlify (Frontend) + Render (Backend) - FREE

#### Frontend (Netlify)
1. Go to https://www.netlify.com
2. Sign up with GitHub
3. "Add new site" → "Import an existing project"
4. Connect GitHub repository
5. Build settings:
   - Base directory: `stay-path-finder-main`
   - Build command: `npm run build`
   - Publish directory: `stay-path-finder-main/dist`
6. Add environment variable:
   - `VITE_API_URL` = Your backend URL
7. Deploy!

**You'll get:** `yourproject.netlify.app`

#### Backend (Render)
1. Go to https://render.com
2. Sign up with GitHub
3. "New" → "Web Service"
4. Connect your repository
5. Configure:
   - Name: `stay-path-finder-backend`
   - Root Directory: `server`
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `node server.js`
6. Add environment variable:
   - `PORT` = 3001
7. Deploy!

**You'll get:** `yourproject.onrender.com`

### Option 3: All-in-One: Render (Frontend + Backend)

1. Deploy Backend (as above)
2. Deploy Frontend:
   - "New" → "Static Site"
   - Connect repository
   - Root Directory: `stay-path-finder-main`
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - Add environment variable: `VITE_API_URL`

## Quick Start: Deploy to Vercel (Easiest)

### Step 1: Prepare Your Code

1. Make sure your code is on GitHub
2. Update `.env` file (or create `.env.production`):
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```

### Step 2: Deploy Frontend

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd stay-path-finder-main
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (your account)
# - Link to existing project? No
# - Project name? stay-path-finder
# - Directory? ./
# - Override settings? No
```

### Step 3: Deploy Backend

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize
cd server
railway init

# Deploy
railway up
```

## Custom Domain Setup (Optional)

### Using Freenom (Free Domain)
1. Register at https://www.freenom.com
2. Get a free domain (e.g., `studentstay.tk`)
3. In Vercel/Netlify:
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### Using Namecheap/GoDaddy (Paid, but cheap)
- Namecheap: ~$10/year for .com domains
- GoDaddy: Similar pricing
- Follow hosting provider's DNS setup guide

## Environment Variables Checklist

### Frontend (.env or Vercel/Netlify settings)
```
VITE_API_URL=https://your-backend-url/api
```

### Backend (Railway/Render settings)
```
PORT=3001
NODE_ENV=production
```

## Post-Deployment Checklist

- [ ] Frontend deployed and accessible
- [ ] Backend deployed and accessible
- [ ] Environment variables set correctly
- [ ] Test registration form
- [ ] Test login functionality
- [ ] Test PG registration
- [ ] Database working (check backend logs)
- [ ] CORS configured correctly
- [ ] HTTPS enabled (automatic on most platforms)

## Troubleshooting

### CORS Issues
If you see CORS errors, update `server/server.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app', 'https://your-frontend.netlify.app'],
  credentials: true
}));
```

### Database Issues
- Railway/Render may reset database on free tier
- Consider using a persistent database service
- Or use environment variables for database path

### Build Errors
- Check Node.js version (should be 18+)
- Ensure all dependencies are in package.json
- Check build logs in deployment platform

## Free Tier Limitations

### Vercel
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ⚠️ Serverless functions have limits

### Netlify
- ✅ 100GB bandwidth/month
- ✅ 300 build minutes/month
- ✅ 100GB storage

### Railway
- ✅ $5 free credit/month
- ⚠️ Sleeps after inactivity (free tier)

### Render
- ✅ Free tier available
- ⚠️ Sleeps after 15 min inactivity
- ⚠️ Slower cold starts

## Recommended: Vercel + Railway

**Best combination for:**
- Fast deployments
- Good free tier
- Easy setup
- Reliable hosting

Your URLs will be:
- Frontend: `https://stay-path-finder.vercel.app`
- Backend: `https://stay-path-finder.up.railway.app`
- Shareable link: `https://stay-path-finder.vercel.app/register-pg`


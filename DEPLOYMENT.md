# Deployment Guide for FocusBridge

This guide will help you deploy FocusBridge to a live URL. Multiple deployment options are provided.

## Prerequisites

1. A GitHub account
2. A hosting service account (Render, Vercel, or Railway - all have free tiers)
3. A MongoDB database (MongoDB Atlas free tier recommended)

## Quick Start: Choose Your Deployment Option

- **Option 1: Render** (Recommended for beginners) - Full-stack hosting
- **Option 2: Vercel + Render** - Vercel for frontend, Render for backend
- **Option 3: Railway** - Full-stack hosting with easy setup

---

## Option 1: Deploy to Render (Recommended)

Render provides free hosting for both frontend and backend services.

## Step 1: Set Up MongoDB Atlas (Free Cloud Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (free tier M0)
4. Create a database user:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
5. Whitelist IP addresses:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0) for simplicity
6. Get your connection string:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `focusbridge` (or your preferred database name)
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/focusbridge?retryWrites=true&w=majority`

## Step 2: Push Code to GitHub

1. Initialize git (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub

3. Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/focusbridge.git
   git branch -M main
   git push -u origin main
   ```

## Step 3: Deploy Backend to Render

1. Go to https://dashboard.render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the backend service:
   - **Name**: `focusbridge-backend`
   - **Environment**: `Node`
   - **Build Command**: `cd Backend && npm install`
   - **Start Command**: `cd Backend && npm start`
   - **Plan**: Free

5. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `PORT` = `4000` (Render will override this, but set it anyway)
   - `MONGODB_URI` = Your MongoDB Atlas connection string from Step 1
   - `HOST` = `0.0.0.0`

6. Click "Create Web Service"
7. Wait for deployment to complete
8. Copy the service URL (e.g., `https://focusbridge-backend.onrender.com`)

## Step 4: Deploy Frontend to Render

1. In Render dashboard, click "New +" → "Static Site"
2. Connect the same GitHub repository
3. Configure the frontend service:
   - **Name**: `focusbridge-frontend`
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`

4. Add Environment Variable:
   - `VITE_API_URL` = Your backend URL from Step 3 (e.g., `https://focusbridge-backend.onrender.com`)
   - **Important**: Make sure there's NO trailing slash in the URL

5. Click "Create Static Site"
6. Wait for deployment to complete
7. Your frontend will be available at a URL like `https://focusbridge-frontend.onrender.com`

## Alternative: Deploy Both Services Using render.yaml

You can also use the `render.yaml` file included in this project:

1. In Render dashboard, click "New +" → "Blueprint"
2. Connect your GitHub repository
3. Render will automatically detect `render.yaml`
4. You'll need to manually set the `MONGODB_URI` environment variable in the backend service settings
5. Render will create both services automatically

## Step 5: Update CORS Settings (if needed)

If you encounter CORS errors, the backend is already configured to allow all origins. If you want to restrict it:

1. Go to your backend service in Render
2. Update the CORS origin in `Backend/server.js` to include your frontend URL

## Troubleshooting

### Backend won't start
- Check the logs in Render dashboard
- Verify `MONGODB_URI` is set correctly
- Ensure MongoDB Atlas IP whitelist includes Render's IPs (or 0.0.0.0/0)

### Frontend can't connect to backend
- Verify `VITE_API_URL` is set to the correct backend URL
- Check that backend is running and accessible
- Ensure CORS is configured correctly

### Database connection errors
- Verify MongoDB Atlas connection string is correct
- Check that database user has proper permissions
- Ensure network access allows connections from Render

## Your Live URLs

After deployment, you'll have:
- **Frontend**: `https://focusbridge-frontend.onrender.com` (or your custom domain)
- **Backend API**: `https://focusbridge-backend.onrender.com`

---

## Option 2: Deploy Frontend to Vercel + Backend to Render

This option uses Vercel for the frontend (excellent performance) and Render for the backend.

### Deploy Backend to Render
Follow Steps 1-3 from Option 1 above to deploy your backend.

### Deploy Frontend to Vercel

1. Go to https://vercel.com and sign up/login
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. Add Environment Variable:
   - `VITE_API_URL` = Your backend URL from Render (e.g., `https://focusbridge-backend.onrender.com`)

6. Click "Deploy"
7. Your frontend will be available at a URL like `https://focusbridge.vercel.app`

**Note**: Update `vercel.json` with your actual backend URL before deploying.

---

## Option 3: Deploy to Railway

Railway provides easy full-stack deployment.

1. Go to https://railway.app and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will auto-detect your backend. Configure it:
   - **Root Directory**: `Backend`
   - **Start Command**: `npm start`

5. Add Environment Variables:
   - `MONGODB_URI` = Your MongoDB Atlas connection string
   - `PORT` = `4000` (Railway will provide PORT automatically, but set it)
   - `HOST` = `0.0.0.0`

6. For the frontend, add another service:
   - Click "New" → "GitHub Repo" (same repo)
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run preview` (or use a static file server)

7. Add Environment Variable to frontend:
   - `VITE_API_URL` = Your backend Railway URL

---

## Environment Variables Reference

### Backend (.env or Render/Railway settings)
```
NODE_ENV=production
PORT=4000
HOST=0.0.0.0
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/focusbridge?retryWrites=true&w=majority
```

### Frontend (.env or Vercel/Render settings)
```
VITE_API_URL=https://your-backend-url.onrender.com
```

**Important**: 
- No trailing slash in `VITE_API_URL`
- For Vite, environment variables must start with `VITE_` to be accessible in the browser

---

## Notes

- Free tier services on Render may spin down after inactivity (takes ~30 seconds to wake up)
- Vercel has excellent performance and doesn't spin down
- Railway free tier has usage limits
- For production use, consider upgrading to a paid plan
- MongoDB Atlas free tier has limitations (512MB storage, shared resources)

---

## Testing Your Deployment

After deployment, test these endpoints:

1. **Backend Health Check**: `https://your-backend-url.onrender.com/`
2. **Frontend**: `https://your-frontend-url.onrender.com`
3. **API Endpoints**:
   - GET `https://your-backend-url.onrender.com/api/tasks`
   - POST `https://your-backend-url.onrender.com/api/tasks` (with task data)

---

## Getting Your Live URL

Once deployed, you'll receive URLs like:
- **Frontend**: `https://focusbridge-frontend.onrender.com` or `https://focusbridge.vercel.app`
- **Backend**: `https://focusbridge-backend.onrender.com`

These URLs are accessible from any browser and can be shared for evaluation.

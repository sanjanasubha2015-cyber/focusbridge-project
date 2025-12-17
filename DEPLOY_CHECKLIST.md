# FocusBridge Deployment Checklist

Follow these steps in order to deploy your website to a live URL.

## ✅ Step 1: Prepare Code for Deployment
- [x] Git repository initialized
- [ ] Code committed to git
- [ ] GitHub repository created
- [ ] Code pushed to GitHub

## ✅ Step 2: Set Up MongoDB Atlas (Database)
- [ ] Create MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
- [ ] Create a free cluster (M0)
- [ ] Create database user (username & password)
- [ ] Whitelist IP addresses (Allow from anywhere: 0.0.0.0/0)
- [ ] Get connection string
- [ ] Save connection string securely

## ✅ Step 3: Deploy Backend to Render
- [ ] Sign up/login to Render at https://render.com
- [ ] Create new Web Service
- [ ] Connect GitHub repository
- [ ] Configure backend service
- [ ] Set environment variables
- [ ] Deploy and get backend URL

## ✅ Step 4: Deploy Frontend to Render
- [ ] Create new Static Site on Render
- [ ] Connect GitHub repository
- [ ] Configure frontend service
- [ ] Set environment variable (VITE_API_URL)
- [ ] Deploy and get frontend URL

## ✅ Step 5: Test Your Live Website
- [ ] Test frontend URL in browser
- [ ] Test API endpoints
- [ ] Verify database connection
- [ ] Test creating/updating/deleting tasks

---

## Your Deployment URLs (Fill these in after deployment)

**Frontend URL:** `https://____________________.onrender.com`
**Backend URL:** `https://____________________.onrender.com`
**MongoDB Connection String:** `mongodb+srv://...` (keep this secret!)

---

## Quick Commands Reference

```bash
# Stage all files
git add .

# Commit changes
git commit -m "Prepare for deployment"

# Add remote (after creating GitHub repo)
git remote add origin https://github.com/YOUR_USERNAME/focusbridge.git

# Push to GitHub
git push -u origin main
```

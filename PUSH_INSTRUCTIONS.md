# How to Push Your Code to GitHub

## Step 1: Get Your Personal Access Token

**Option A: If you already created the token**
- Go to: https://github.com/settings/tokens
- Look for "FocusBridge Deployment" token
- If you see it, you'll need to create a NEW one (GitHub doesn't show the token value again)
- Click "Generate new token (classic)" again

**Option B: Create a new token**
1. Go to: https://github.com/settings/tokens/new
2. Note: `FocusBridge Deployment`
3. Expiration: Choose 90 days (or your preference)
4. Check the box: **`repo`** (Full control of private repositories)
5. Click "Generate token"
6. **IMMEDIATELY COPY THE TOKEN** - it starts with `ghp_` and you won't see it again!

## Step 2: Push Your Code

Run this command in your terminal:

```bash
cd "/Users/sanjanasubha/Web development/FocusBridge"
git push -u origin main
```

When prompted:
- **Username:** `sanjanasubha2015-cyber`
- **Password:** Paste your Personal Access Token (the `ghp_...` token, NOT your GitHub password)

---

## Alternative: Use GitHub Desktop (Easiest!)

1. Download GitHub Desktop: https://desktop.github.com/
2. Sign in with your GitHub account
3. File → Add Local Repository
4. Select: `/Users/sanjanasubha/Web development/FocusBridge`
5. Click "Publish repository"
6. Done! Your code will be pushed automatically.

---

## After Pushing Successfully

Once your code is on GitHub, we can proceed with:
1. Setting up MongoDB Atlas (database)
2. Deploying to Render (hosting)
3. Getting your live website URL!

Let me know when the code is pushed and I'll help with the next steps!

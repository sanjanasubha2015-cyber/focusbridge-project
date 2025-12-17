# How to Push Code to GitHub

## Option 1: Use GitHub CLI (Easiest)

If you have GitHub CLI installed:

```bash
gh auth login
```

Then push:
```bash
cd "/Users/sanjanasubha/Web development/FocusBridge"
git push -u origin main
```

## Option 2: Use Personal Access Token (Recommended)

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "FocusBridge Deployment"
4. Select scopes: Check `repo` (this gives full repository access)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)

7. Then push using the token as password:

```bash
cd "/Users/sanjanasubha/Web development/FocusBridge"
git push -u origin main
```

When prompted:
- Username: `sanjanasubha2015-cyber`
- Password: **Paste your Personal Access Token** (not your GitHub password)

## Option 3: Use GitHub Desktop

1. Download GitHub Desktop: https://desktop.github.com/
2. Sign in with your GitHub account
3. Add the repository
4. Push from the GUI

## Option 4: Manual Push via Terminal

Run this command and enter your credentials when prompted:

```bash
cd "/Users/sanjanasubha/Web development/FocusBridge"
git push -u origin main
```

If it asks for username/password, use:
- Username: `sanjanasubha2015-cyber`
- Password: Your Personal Access Token (from Option 2)

---

**Quickest Solution:** Use Option 2 (Personal Access Token) - it takes 2 minutes and works immediately!

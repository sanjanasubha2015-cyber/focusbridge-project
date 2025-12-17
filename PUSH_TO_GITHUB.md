# How to Push Code to GitHub

## Step 1: Get Your Repository URL

1. Go to your GitHub repository page (e.g., https://github.com/YOUR_USERNAME/focusbridge)
2. Click the green "Code" button
3. Copy the HTTPS URL (it will look like: `https://github.com/YOUR_USERNAME/focusbridge.git`)

## Step 2: Add Remote and Push

Once you have the URL, run these commands:

```bash
cd "/Users/sanjanasubha/Web development/FocusBridge"
git remote add origin https://github.com/YOUR_USERNAME/focusbridge.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## If You Get Authentication Errors

If GitHub asks for authentication, you may need to:
1. Use a Personal Access Token instead of password
2. Or use SSH instead of HTTPS

Let me know your repository URL and I can help you push the code!

# GitHub Setup & Deployment Guide

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in with your account: **ianubhavtyagi13@gmail.com**
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository name: `Fitbit` (or `fitbit-fitness-tracker`)
4. Description: "Fitness tracking web application built with Next.js"
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

## Step 2: Setup Git in Project Directory

Open PowerShell or Terminal in your project folder:
```
C:\Users\ianub\Desktop\Abhinav\Fit Bit
```

Run these commands one by one:

```powershell
# Remove any existing git in wrong location (if needed)
# Then initialize git in the project directory
git init

# Configure git with your GitHub account
git config user.email "ianubhavtyagi13@gmail.com"
git config user.name "Anubhav Tyagi"

# Add all project files
git add .

# Commit the files
git commit -m "Initial commit: Fitbit fitness tracking app with authentication, activities, workouts, goals, and profile"

# Add your GitHub repository as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/Fitbit.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** Replace `YOUR_USERNAME` with your actual GitHub username for the account **ianubhavtyagi13@gmail.com**

## Step 3: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with your GitHub account (ianubhavtyagi13@gmail.com)
3. Click **"New Project"**
4. Import your `Fitbit` repository
5. Vercel will auto-detect Next.js settings
6. Click **"Deploy"**
7. Your app will be live in 2-3 minutes! 🎉

## Alternative: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Sign in with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click **"Deploy site"**

## Troubleshooting

### If git push asks for credentials:
- Use a Personal Access Token instead of password
- Go to GitHub → Settings → Developer settings → Personal access tokens → Generate new token
- Use the token as your password when pushing

### If you get "repository not found":
- Make sure you created the repository on GitHub first
- Check that the repository name matches in the remote URL
- Verify you're logged into the correct GitHub account

## Your Project is Ready!

Once deployed, you'll get a live URL like:
- Vercel: `https://fitbit-xxxxx.vercel.app`
- Netlify: `https://fitbit-xxxxx.netlify.app`

Share this URL with anyone to access your fitness tracking app!


# GitHub & Vercel Deployment Guide

## 📋 Step 1: Create GitHub Repository

### Option A: Using GitHub Website (Recommended)

1. Go to https://github.com/new
2. Fill in the details:
   - **Repository name**: `plainfield_luminary`
   - **Description**: "Plainfield Luminary Program - A 501(c)3 nonprofit website for lighting and uniting Plainfield"
   - **Visibility**: Public (or Private if you prefer)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
3. Click "Create repository"

4. After creation, GitHub will show you commands. Use these in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/plainfield_luminary.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

### Option B: Install GitHub CLI (for future convenience)

1. Download from: https://cli.github.com/
2. Install and restart terminal
3. Run: `gh auth login`
4. Then run:
```bash
gh repo create plainfield_luminary --public --source=. --remote=origin --description "Plainfield Luminary Program website"
git push -u origin main
```

---

## 🚀 Step 2: Deploy to Vercel

### Quick Deploy (Recommended)

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import your GitHub repository:
   - Click "Import Git Repository"
   - Find `plainfield_luminary` in the list
   - Click "Import"

4. Configure the project:
   - **Framework Preset**: Astro (should auto-detect)
   - **Build Command**: `npm run build` (should auto-fill)
   - **Output Directory**: `dist` (should auto-fill)
   - **Install Command**: `npm install` (should auto-fill)

5. Click "Deploy"

That's it! Vercel will:
- Build your site
- Deploy it to a production URL
- Set up automatic deployments for every push to main

### Your Site Will Be Live At:
- Production: `https://plainfield-luminary.vercel.app`
- You can add a custom domain later in Vercel settings

---

## 🎯 Commands to Run Now

Run these commands in your terminal (in the plainfield_luminary directory):

```powershell
# Add your GitHub repository as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/plainfield_luminary.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🔄 Future Updates

After initial setup, whenever you make changes:

```powershell
# Stage changes
git add .

# Commit changes
git commit -m "Your commit message here"

# Push to GitHub
git push
```

Vercel will automatically detect the push and redeploy your site! 🎉

---

## ⚙️ Optional: Custom Domain

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `plainfieldluminary.org`)
4. Follow Vercel's instructions to update your domain's DNS settings

---

## 📝 Important Notes

- ✅ Git repository is initialized
- ✅ All files are committed
- ⏳ Need to create GitHub repo and push
- ⏳ Need to connect to Vercel

**Next Step**: Create the GitHub repository using the instructions above!

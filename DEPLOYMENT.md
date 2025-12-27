# Deployment Guide

This guide will help you deploy the Fitbit application to various platforms.

## Prerequisites

- GitHub account
- Node.js 18+ installed locally
- Git installed

## Deploying to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Option 1: Deploy via Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/Abhinavtyagiji/Fitbit.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your `Fitbit` repository
   - Vercel will automatically detect Next.js
   - Click "Deploy"
   - Your app will be live in minutes!

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to link your project

## Deploying to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder, or
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`

## Environment Variables

If you need to add environment variables:

1. Create a `.env.local` file (already in `.gitignore`)
2. Add your variables:
   ```
   NEXT_PUBLIC_APP_URL=https://your-domain.com
   ```
3. In Vercel/Netlify dashboard, add the same variables in settings

## GitHub Actions (CI/CD)

The project includes GitHub Actions workflows:

- **CI Workflow** (`.github/workflows/ci.yml`): Runs on every push/PR
- **Deploy Workflow** (`.github/workflows/deploy.yml`): Deploys on main branch push

To use the deploy workflow, add these secrets to your GitHub repository:
- `VERCEL_TOKEN`: Get from Vercel dashboard
- `ORG_ID`: Your Vercel organization ID
- `PROJECT_ID`: Your Vercel project ID

## Custom Domain

1. In Vercel/Netlify dashboard, go to project settings
2. Add your custom domain
3. Follow DNS configuration instructions
4. SSL certificate is automatically provisioned

## Troubleshooting

### Build Errors
- Ensure Node.js version is 18+
- Run `npm install` before building
- Check for TypeScript errors: `npm run lint`

### Deployment Issues
- Check build logs in Vercel/Netlify dashboard
- Ensure all dependencies are in `package.json`
- Verify environment variables are set correctly

## Support

For issues or questions:
- Email: abhinav.k.t56@gmail.com
- GitHub: [@Abhinavtyagiji](https://github.com/Abhinavtyagiji)


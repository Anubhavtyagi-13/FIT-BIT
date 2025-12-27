# Quick Start Guide

Get your Fitbit application up and running in minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 3: Build for Production

```bash
npm run build
npm start
```

## Step 4: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Fitbit fitness tracking app"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/Abhinavtyagiji/Fitbit.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 5: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your `Fitbit` repository
5. Click "Deploy"

That's it! Your app will be live in minutes.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
Fitbit/
├── app/              # Next.js app directory
│   ├── layout.tsx   # Root layout with navigation
│   ├── page.tsx     # Home page (Dashboard)
│   └── globals.css  # Global styles
├── components/       # React components
│   ├── Dashboard.tsx
│   ├── ActivityCard.tsx
│   ├── StatsOverview.tsx
│   ├── ProgressChart.tsx
│   ├── WorkoutList.tsx
│   ├── GoalsList.tsx
│   └── Navigation.tsx
├── lib/             # Utility functions
│   └── data.ts      # Mock data storage
├── types/           # TypeScript definitions
│   └── index.ts
├── public/          # Static assets
└── .github/         # GitHub workflows
    └── workflows/
```

## Features

✅ Dashboard with real-time metrics
✅ Step tracking
✅ Calorie tracking
✅ Workout logging
✅ Progress charts
✅ Goal setting
✅ Responsive design

## Need Help?

- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment details
- Check [README.md](./README.md) for full documentation
- Contact: abhinav.k.t56@gmail.com


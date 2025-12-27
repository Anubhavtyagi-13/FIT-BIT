# Fitbit - Fitness Tracking Website

A modern, comprehensive fitness tracking web application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🔐 **User Authentication**: Sign up and login functionality
- 📊 **Dashboard**: Real-time overview of your fitness metrics
- 👣 **Step Tracking**: Track your daily steps and set goals
- 🔥 **Calorie Tracking**: Monitor calories burned and consumed
- 💪 **Workout Logging**: Log and track your workouts with add/edit/delete
- 📈 **Progress Charts**: Visualize your fitness progress over time
- 🎯 **Goal Setting**: Set and track fitness goals with progress tracking
- 👤 **Profile Management**: Manage your personal information, BMI, and BMR calculations
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Abhinavtyagiji/Fitbit.git
cd Fitbit
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub** (see steps below)
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"New Project"**
4. Import your `Fitbit` repository
5. Vercel will auto-detect Next.js settings
6. Click **"Deploy"** - Your app will be live in minutes!

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect your GitHub repository
4. Set build command: `npm run build`
5. Set publish directory: `.next`
6. Deploy!

### Environment Variables

No environment variables are required for basic functionality. If you add features that need API keys, add them in your deployment platform's settings.

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── ...
├── components/          # React components
├── lib/                # Utility functions
├── types/              # TypeScript type definitions
└── public/             # Static assets
```

## Author

**Abhinav Tyagi**
- Email: abhinav.k.t56@gmail.com
- Phone: +91 7310789100
- GitHub: [@Abhinavtyagiji](https://github.com/Abhinavtyagiji)
- LinkedIn: [Abhinav Tyagi](https://www.linkedin.com/in/abhinav-tyagi-1380892a1/)

## License

This project is open source and available under the MIT License.


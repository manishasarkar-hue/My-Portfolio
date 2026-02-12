# Setup & Deployment Guide

## 🚀 Local Development

### Prerequisites
- Node.js 18+ (or install via nvm)
- pnpm (recommended) or npm

### Install Dependencies
```bash
pnpm install
# or
npm install
```

### Run Development Server
```bash
pnpm run dev
# or
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production
```bash
pnpm run build
# or
npm run build
```

Output will be in the `dist/` folder.

### Preview Production Build
```bash
pnpm run preview
# or
npm run preview
```

## 📦 Environment Variables

Create a `.env` file (or copy from `.env.example`):
```
VITE_APP_ID=app-9ku02t2eir5t
```

> **Note:** All environment variables starting with `VITE_` are automatically exposed to the client-side code.

## 🌐 Deploy to Vercel

### Step 1: Connect Your Repository
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your repository

### Step 2: Configure Build Settings
The `vercel.json` file is pre-configured with:
- **Build Command:** `pnpm run build`
- **Output Directory:** `dist`
- **Install Command:** `pnpm install`

No additional configuration needed!

### Step 3: Add Environment Variables (if needed)
1. In Vercel Dashboard, go to Settings → Environment Variables
2. Add `VITE_APP_ID=app-9ku02t2eir5t`
3. Deploy

### Step 4: Deploy
Once configured, every push to your repository will automatically deploy.

## 📝 Project Structure
```
src/
├── components/       # React components
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── contexts/        # React contexts
├── types/           # TypeScript types
└── services/        # API services
```

## 🧪 Testing & Linting
```bash
pnpm run lint
```

## 🔗 Useful Commands
- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build locally
- `pnpm run lint` - Run linting and type checks

---

Happy coding! 🎉

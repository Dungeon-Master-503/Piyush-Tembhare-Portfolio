# Piyush Rajendra Tembhare — Portfolio

Personal portfolio website for **Piyush Rajendra Tembhare** (Aspiring Generative AI Engineer | B.Tech AI & ML Student, Pune, Maharashtra, India).

Built with React, TypeScript, Tailwind CSS v4, Vite, and Firebase (Cloud Firestore + Google Sign-In).

## Features

- Editorial dark espresso, warm ivory, and blush-coral layout designed for clarity and fast reading on desktop and mobile.
- Live Firestore sync for portfolio details and projects (`portfolio/data`), readable by every visitor.
- Working contact form backed by Cloud Firestore (`messages/{messageId}`), viewable only by the verified owner.
- Owner-only editing console protected by Firebase Google Sign-In (no hardcoded passwords or client-side PINs).
- Strict input validation, safe external URL handling, and inline delete confirmations.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons, Motion
- **Typography:** Antonio, Plus Jakarta Sans, IBM Plex Mono
- **Backend / Persistence:** Firebase Cloud Firestore & Firebase Authentication (Google Sign-In)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure Firebase:
   Place your Firebase web config in `firebase-applet-config.json` (ensure `projectId`, `appId`, `apiKey`, `authDomain`, and `firestoreDatabaseId` match your project).
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   ```

## Security Notes

- `firestore.rules` enforces default-deny access across all collections.
- `portfolio/data` is publicly readable (`get`) and writable only by verified owner Google accounts.
- `messages` allows validated public `create` submissions and restricts `get`, `list`, and `delete` to verified owner Google accounts.
- Before deploying broadly or sharing publicly, review `firebase-applet-config.json` and `firestore.rules` and ensure Google Sign-In is enabled with your production domain added to Firebase Authentication's Authorized Domains.

## Contact

- **Email:** ptembhare503@gmail.com
- **Phone:** +91 9404631699
- **LinkedIn:** https://www.linkedin.com/in/piyush-tembhare
- **Portfolio:** https://piyush-tembhare-portfolio.vercel.app/

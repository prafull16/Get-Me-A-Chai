# Get Me A Chai ☕

A simple full-stack crowdfunding web app (inspired by Buy Me a Coffee) built as a student learning project with Next.js App Router, React, Tailwind CSS, MongoDB, NextAuth.js, and Razorpay (test mode).

## Features

- **Home Page (`/`)**: Hero section, 3-card overview ("Your fans can buy you a chai"), navbar, and footer.
- **Authentication (`/login`)**: Sign in with GitHub or Google using NextAuth.js.
- **Dashboard (`/dashboard`)**: Update your profile (`name`, `username`, `profilepic`, `coverpic`) and add your Razorpay test keys (`razorpayid`, `razorpaysecret`).
- **Public Profile Page (`/[username]`)**: View a creator's cover photo, avatar, supporter count, total raised, Top 10 Supporters list, and send a payment via Razorpay with quick ₹10 / ₹20 / ₹30 buttons and toast notifications.

## Tech Stack

- Next.js (App Router) & React (JavaScript, functional components & hooks)
- Tailwind CSS
- MongoDB & Mongoose
- NextAuth.js (GitHub & Google OAuth)
- Razorpay (Test Mode)
- React Toastify

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in the values inside `.env.local`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/get-me-a-chai
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_string

GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret

GOOGLE_ID=your_google_client_id
GOOGLE_SECRET=your_google_client_secret

NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_test_secret
```

Where to get these keys:
- **MongoDB**: Local MongoDB Compass URI or a free MongoDB Atlas cluster connection string.
- **NEXTAUTH_SECRET**: Any long random string (you can generate one with `openssl rand -base64 32`).
- **GitHub OAuth**: GitHub Settings -> Developer Settings -> OAuth Apps -> Callback URL: `http://localhost:3000/api/auth/callback/github`.
- **Google OAuth**: Google Cloud Console -> APIs & Services -> Credentials -> OAuth 2.0 Client ID -> Redirect URI: `http://localhost:3000/api/auth/callback/google`.
- **Razorpay**: Create a Razorpay account, switch to **Test Mode**, and generate your API Key ID & Secret from Settings -> API Keys.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

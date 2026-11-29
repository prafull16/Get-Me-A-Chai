# ☕ Get Me A Chai

A full-stack creator support platform inspired by Buy Me a Coffee. It allows creators to build personalized pages, connect with supporters, and receive contributions through secure online payments.

🌐 **Live Demo:** https://get-me-a-chai2-mu.vercel.app/

## ✨ Features

- **Authentication:** Sign in using Google and GitHub with NextAuth.js.
- **Creator Dashboard:** Manage your profile and payment details.
- **Personalized Pages:** Custom username, profile picture, and cover image.
- **Support Creators:** Allow fans to contribute money to their favorite creators.
- **Razorpay Integration:** Secure payment processing with Razorpay.
- **Supporter Rankings:** Display the top 10 supporters.
- **Payment History:** Track successful contributions.
- **Responsive Design:** Clean and responsive user interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | React framework |
| React 18 | Frontend UI |
| Tailwind CSS 3 | Styling |
| MongoDB | Database |
| Mongoose | Database modeling |
| NextAuth.js | Authentication |
| Razorpay | Payment integration |
| React Toastify | Notifications |

## 📸 Project Overview

Visit the live website:

https://get-me-a-chai2-mu.vercel.app/

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/prafull16/Get-Me-A-Chai.git
```

**2. Navigate to the project folder**

```bash
cd Get-Me-A-Chai
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the root directory and add the following variables:

```env
MONGODB_URI=your_mongodb_connection_string

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret

GOOGLE_ID=your_google_client_id
GOOGLE_SECRET=your_google_client_secret

NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Replace the placeholder values with your actual credentials.

**5. Start the development server**

```bash
npm run dev
```

**6. Open in your browser**

```text
http://localhost:3000
```

## 🔐 Environment Configuration

You need the following services to run the complete application:

- MongoDB Atlas – Database hosting
- GitHub OAuth – GitHub authentication
- Google Cloud Console – Google authentication
- Razorpay – Payment gateway (Test Mode for development)

## 💳 Payments

This project integrates Razorpay for processing contributions.

- Test Mode is used for development.
- Payments are verified using Razorpay signature verification.
- Only successfully verified payments are marked as completed.

## 🚀 Deployment

The application is deployed using Vercel.

**Live Website:** https://get-me-a-chai2-mu.vercel.app/

## 👨‍💻 Author

**Prafull Baghel**

- GitHub: [@prafull16](https://github.com/prafull16)
- LinkedIn: [Prafull Baghel](https://www.linkedin.com/in/prafull-baghel/)

---

⭐ If you like this project, consider giving it a star on GitHub!


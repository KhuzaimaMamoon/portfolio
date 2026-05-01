# Khuzaima Mamoon – Portfolio Website

A production-ready Full Stack Developer Portfolio built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), featuring a dark futuristic design, animated particle background, Framer Motion scroll animations, and a Nodemailer contact form.

## 🚀 Tech Stack

| Layer     | Technology                                          |
|-----------|-----------------------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS, Framer Motion         |
| Backend   | Node.js, Express.js, Nodemailer                     |
| Styling   | Glassmorphism, tsparticles, Space Grotesk font      |
| Deploy    | Vercel (monorepo)                                   |

---

## 📁 Project Structure

```
portfolio/
├── client/          → React + Vite Frontend
├── server/          → Node.js + Express Backend
└── vercel.json      → Vercel monorepo config
```

---

## ⚙️ Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KhuzaimaMamoon/portfolio.git
cd portfolio
```

### 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Fill in your Gmail credentials in .env
node index.js
# ✅ Server running on http://localhost:5000
```

### 3. Frontend Setup

Open a **new terminal**:

```bash
cd client
npm install
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000
npm run dev
# ✅ App running on http://localhost:5173
```

---

## 🔑 Environment Variables

### `server/.env`

```env
EMAIL_USER=khuzaimamamoon766@gmail.com
EMAIL_PASS=your_gmail_app_password
PORT=5000
```

> **Note:** Use a Gmail App Password (not your account password). Enable 2FA → Generate App Password.

### `client/.env`

```env
VITE_API_URL=http://localhost:5000
```

---

## 🌐 Vercel Deployment

1. Push project to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Set environment variables in Vercel dashboard:
   - `EMAIL_USER`
   - `EMAIL_PASS`
4. Deploy!

---

## 👤 Author

**Khuzaima Mamoon** – Full Stack Developer  
📧 khuzaimamamoon766@gmail.com  
🐙 [GitHub](https://github.com/KhuzaimaMamoon) | 💼 [LinkedIn](https://www.linkedin.com/in/khuzaima-mamoon-759357277/)

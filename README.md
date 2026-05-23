# 📚 Study Resources Sharing Platform

A web application where students can upload, share, and discover study materials like notes, PDFs, and presentations — organized by department and semester.

🌐 **Live Demo:** [https://student-study-hub-41403.web.app](https://student-study-hub-41403.web.app)

---

## ✨ Features

- 📤 Upload study materials (PDF, DOCX, PPT) or share external links
- 🔍 Browse resources by department, semester, and tags
- 🔐 Google Authentication via Firebase
- ☁️ File storage powered by Cloudinary
- 📊 Admin dashboard with usage analytics
- 🌙 Dark mode support
- 📱 Fully responsive design

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React + Vite | Frontend framework |
| Firebase Auth | User authentication |
| Firestore | Database |
| Cloudinary | File storage |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| React Router | Navigation |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- A Firebase project
- A Cloudinary account

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Gagana-bm/study-resources-sharing-platform.git
cd study-resources-sharing-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root folder using `.env.example` as a template:
```bash
cp .env.example .env
```

Fill in your Firebase and Cloudinary credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

4. **Start the development server**
```bash
npm run dev
```

---

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Page components
├── firebase/         # Firebase configuration
├── context/          # Auth context
├── hooks/            # Custom hooks
├── services/         # API services
├── routes/           # Route definitions
└── utils/            # Utility functions
```

---

## 🔒 Environment Variables

Never commit your `.env` file. Use `.env.example` as a reference for required variables.

---

## 📄 License

This project is for educational purposes as part of an internship project.

---

Made with ❤️ by Gagana

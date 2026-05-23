# Study Resource Sharing Platform

A full-stack, production-ready web application for students to share, browse, and download study resources. Built with React.js, Firebase, and Tailwind CSS.

## 🚀 Features

- **User Authentication**: Secure Login/Signup with Email and Google.
- **Resource Management**: Upload PDFs, notes, and external links with metadata.
- **Advanced Search**: Filter resources by subject, department, semester, and tags.
- **Modern Dashboard**: Visual statistics and recent activity tracking.
- **Admin Control Panel**: Full moderation capabilities for resources and users.
- **Glassmorphism UI**: Beautiful, premium design with dark/light mode support.
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices.
- **Smooth Animations**: Powered by Framer Motion for a premium feel.

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite)
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Charts**: Recharts

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd study-resources-sharing-platform
```

### 2. Install dependencies
```bash
npm install
```

### 3. Firebase Configuration
Create a `.env` file in the root directory based on `.env.example` and add your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Firestore Rules
Set the following rules in your Firebase Console for Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    match /resources/{resourceId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      allow delete: if request.auth != null && (request.auth.uid == resource.data.uploadedBy.uid || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

### 5. Storage Rules
Set the following rules for Firebase Storage:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /resources/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.resource.size < 10 * 1024 * 1024;
    }
  }
}
```

### 6. Run the application
```bash
npm run dev
```

## 📝 License
This project is licensed under the MIT License.

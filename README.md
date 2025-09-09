# HidayahQuotes - Islamic Quotes Platform

A modern web application for sharing and discovering inspiring Islamic quotes from the Quran and Hadith. Built with React, Node.js, and MongoDB.

## 🌟 Features

- **Quote Management**: Browse, submit, and manage Islamic quotes
- **User Authentication**: Secure login with Firebase Authentication
- **Admin Panel**: Review and approve submitted quotes
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Real-time Updates**: Live quote feeds and user interactions
- **Multi-language Support**: Arabic and English quotes

## 🛠️ Technologies Used

### Frontend

- **React 18** - Modern UI library with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Beautiful component library for Tailwind
- **Axios** - HTTP client for API requests
- **React Router** - Client-side routing

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with MongoDB Atlas
- **Firebase Admin SDK** - Authentication and user management
- **CORS** - Cross-origin resource sharing

### Authentication & Database

- **Firebase Authentication** - Secure user authentication
- **MongoDB Atlas** - Cloud database service
- **JWT Tokens** - Secure API authentication

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account
- Firebase project

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd islamic-quotes-project
   ```

2. **Install Frontend Dependencies**

   ```bash
   cd HidayahQuotes
   npm install
   ```

3. **Install Backend Dependencies**

   ```bash
   cd ../HidayahQuotes-Backend
   npm install
   ```

4. **Environment Setup**

   Create a `.env` file in the `HidayahQuotes-Backend` directory:

   ```env
   PORT=5001
   DB_USER=your_mongodb_username
   DB_PASS=your_mongodb_password
   FB_SERVICE=your_base64_encoded_firebase_service_account
   ```

   **Firebase Service Account Setup:**

   - Go to Firebase Console → Project Settings → Service Accounts
   - Generate a new private key (JSON file)
   - Convert the JSON to base64 and add to `FB_SERVICE`

5. **Firebase Configuration**

   Create `firebase_init.js` in the `HidayahQuotes` directory:

   ```javascript
   import { initializeApp } from "firebase/app";
   import { getAuth } from "firebase/auth";

   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-auth-domain",
     projectId: "your-project-id",
     storageBucket: "your-storage-bucket",
     messagingSenderId: "your-messaging-sender-id",
     appId: "your-app-id",
   };

   const app = initializeApp(firebaseConfig);
   export const auth = getAuth(app);
   ```

### Running the Application

1. **Start the Backend Server**

   ```bash
   cd HidayahQuotes-Backend
   npm start
   ```

   The backend will run on `http://localhost:5001`

2. **Start the Frontend Development Server**
   ```bash
   cd HidayahQuotes
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## 🔧 Recent Fixes & Improvements

### Backend Connection Issues Resolved

**Problem:** Frontend was getting `ERR_CONNECTION_REFUSED` errors when trying to connect to the backend.

**Root Cause:**

- Malformed Firebase service account JSON in environment variables
- API routes were defined inside an async function that wasn't executing properly
- Database connection failures preventing route registration

**Solutions Implemented:**

1. **Enhanced Error Handling**

   - Added comprehensive Firebase configuration error handling
   - Graceful degradation when Firebase service is unavailable
   - Proper error messages and logging

2. **Route Architecture Improvement**

   - Moved API routes outside the database connection function
   - Added database connection middleware
   - Routes now available immediately when server starts

3. **Configuration Updates**

   - Updated frontend to use port 5001
   - Fixed axios base URL configuration
   - Updated AuthProvider to use correct backend port

4. **Database Connection Resilience**
   - Added automatic retry mechanism for database connections
   - Connection status tracking
   - Proper error handling for database operations

## 📁 Project Structure

```
islamic-quotes-project/
├── HidayahQuotes/                 # Frontend React Application
│   ├── src/
│   │   ├── Components/            # Reusable UI components
│   │   ├── Context/              # React Context providers
│   │   ├── Hooks/                # Custom React hooks
│   │   ├── Layout/               # Layout components
│   │   ├── Page/                 # Page components
│   │   ├── routes/               # Route configurations
│   │   └── Shared/               # Shared components
│   ├── public/                   # Static assets
│   └── package.json
├── HidayahQuotes-Backend/         # Backend Node.js Application
│   ├── index.js                  # Main server file
│   ├── .env                      # Environment variables
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Public Endpoints

- `GET /` - Health check
- `GET /quotes` - Get approved quotes (with optional limit)
- `GET /quotes/pending` - Get pending quotes for review

### Protected Endpoints (Require Authentication)

- `POST /users` - Create or update user
- `GET /users/:uid` - Get user by UID
- `POST /quotes` - Submit new quote
- `GET /quotes/user/:uid` - Get user's quotes
- `PUT /quotes/:id` - Update quote
- `DELETE /quotes/:id` - Delete quote
- `PATCH /quotes/:id/approve` - Approve quote (admin)

## 🔐 Authentication Flow

1. User signs up/logs in through Firebase Authentication
2. Frontend receives Firebase ID token
3. Token is sent with API requests in Authorization header
4. Backend verifies token with Firebase Admin SDK
5. User data is stored/retrieved from MongoDB

## 🎨 UI Components

- **QuoteCard**: Displays individual quotes with source and category
- **AuthProvider**: Manages authentication state
- **PrivateRoute**: Protects authenticated routes
- **AdminRoute**: Restricts admin-only features
- **Navigation**: Responsive navigation bar

## 🚀 Deployment

### Backend Deployment

1. Deploy to platforms like Heroku, Railway, or DigitalOcean
2. Set environment variables in deployment platform
3. Ensure MongoDB Atlas is accessible from deployment platform

### Frontend Deployment

1. Build the production version: `npm run build`
2. Deploy to Vercel, Netlify, or similar platforms
3. Update API base URL for production environment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Backend Connection Refused**

   - Ensure backend is running on port 5001
   - Check if MongoDB connection is established
   - Verify Firebase service account configuration

2. **Firebase Authentication Errors**

   - Check Firebase configuration in frontend
   - Verify Firebase service account in backend
   - Ensure Firebase project is properly set up

3. **Database Connection Issues**
   - Verify MongoDB Atlas credentials
   - Check network access settings in MongoDB Atlas
   - Ensure IP address is whitelisted

### Getting Help

If you encounter issues:

1. Check the console logs for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check that both frontend and backend servers are running

## 🔄 Recent Updates

- ✅ Fixed backend connection issues
- ✅ Enhanced error handling for Firebase configuration
- ✅ Improved database connection resilience
- ✅ Updated frontend to use correct backend port
- ✅ Added comprehensive logging and debugging

---

**Happy Coding! 🚀**

For questions or support, please open an issue in the repository.

# LMS Frontend - React Application

A modern, responsive Learning Management System frontend built with React.js, featuring role-based authentication, course management, and interactive learning experiences.

## 🚀 Features

### 🔐 Authentication & Authorization
- JWT-based secure authentication
- Role-based access control (Student, Instructor, Admin)
- Protected routes with role validation
- Secure session management

### 📚 Course Management
- Browse and search courses
- Course enrollment system
- Progress tracking
- Interactive course viewer
- Instructor course creation tools

### 👥 Role-Based Dashboards
- **Student Dashboard**: Enrolled courses, progress tracking, achievements
- **Instructor Dashboard**: Course management, student analytics, revenue tracking
- **Admin Dashboard**: User management, platform analytics, system settings

### 🎨 Modern UI/UX
- Responsive design with Tailwind CSS
- Component-based architecture
- Interactive components with Lucide icons
- Toast notifications
- Loading states and error handling

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router DOM
- **Styling**: Tailwind CSS, Lucide React Icons
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **Build Tool**: Create React App

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   └── CourseCard.jsx
│   ├── context/            # React Context
│   │   └── AuthContext.js
│   ├── pages/              # Page components
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── DashboardPage.jsx
│   ├── routes/             # Route protection
│   │   └── ProtectedRoute.jsx
│   ├── services/           # API integration
│   │   └── api.js
│   ├── styles/             # Global styles
│   │   └── index.css
│   ├── App.jsx             # Main App component
│   └── index.js            # Entry point
├── package.json
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd LMS-Backend/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 🔗 API Integration

The frontend is configured to communicate with the backend API at `http://localhost:5000/api` by default. You can modify this in the `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎯 Available Routes

### Public Routes
- `/` - Redirects to dashboard
- `/login` - User login
- `/register` - User registration

### Protected Routes
- `/dashboard` - Role-based dashboard
- `/courses` - Course listing
- `/courses/:id` - Course details
- `/profile` - User profile

### Instructor Routes
- `/instructor/courses` - Course management
- `/instructor/create-course` - Create new course

### Admin Routes
- `/admin/users` - User management
- `/admin/settings` - System settings

## 🔐 Authentication Flow

1. **Login**: Users authenticate with email/password
2. **Token Storage**: JWT token stored in localStorage
3. **API Requests**: Token automatically attached to all requests
4. **Route Protection**: Protected routes check authentication status
5. **Role Validation**: Certain routes require specific roles

## 🎨 UI Components

### Core Components
- **Navbar**: Responsive navigation with role-based menu
- **CourseCard**: Reusable course display component
- **ProtectedRoute**: HOC for route protection

### Pages
- **LoginPage**: Secure login with form validation
- **RegisterPage**: User registration with role selection
- **DashboardPage**: Role-based dashboard with statistics

## 🛡️ Security Features

- JWT token-based authentication
- Protected routes with role validation
- Input validation and sanitization
- Secure API communication
- XSS protection

## 📱 Responsive Design

- Mobile-first approach
- Responsive navigation menu
- Adaptive layouts
- Touch-friendly interactions

## 🔧 Development

### Available Scripts
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Code Style
- ES6+ JavaScript
- Functional components with hooks
- Tailwind CSS for styling
- Component-based architecture

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The build folder contains the optimized production build.

### Environment Variables
Ensure all required environment variables are set in production:
- `REACT_APP_API_URL` - Backend API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository.

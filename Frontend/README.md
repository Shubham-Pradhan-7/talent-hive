# TalentHive Frontend

A vibrant, modern React frontend for the TalentHive portfolio showcase platform.

## Features

- 🎨 **Vibrant UI** - Modern design with gradients and smooth animations
- 🔐 **Authentication** - Login/Signup with role-based access (Creator/Client)
- 📱 **Responsive** - Works beautifully on all devices
- 🎯 **Public Pages** - Home, Portfolio Gallery, Portfolio Details, Contact, Testimonials
- 👨‍🎨 **Creator Dashboard** - Manage inquiries, projects, and portfolio items
- 👤 **Client Dashboard** - View projects, provide feedback, approve milestones
- 🔄 **Real-time Updates** - Seamless integration with backend API

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```
VITE_API_URL=http://localhost:4000/api
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Tech Stack

- **React 18** - UI library
- **React Router** - Navigation
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library

## Project Structure

```
src/
  ├── components/      # Reusable components (Navbar, Footer, ProtectedRoute)
  ├── contexts/        # React contexts (AuthContext)
  ├── pages/          # Page components
  │   ├── auth/       # Login, Signup
  │   ├── creator/    # Creator dashboard pages
  │   ├── client/     # Client dashboard pages
  │   └── ...         # Public pages
  ├── services/       # API service layer
  ├── App.jsx         # Main app component
  └── main.jsx        # Entry point
```


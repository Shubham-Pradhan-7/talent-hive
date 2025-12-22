# TalentHive - Portfolio Showcase Platform

A full-stack platform for creative professionals to showcase their work, manage client projects, and handle inquiries seamlessly.

## 🚀 Features

### Public Features
- **Home Page** - Beautiful landing page with feature highlights
- **Portfolio Gallery** - Browse creative work with filtering and search
- **Portfolio Details** - Detailed project pages with galleries
- **Contact/Inquiry Form** - Submit project inquiries
- **Testimonials** - View client feedback and testimonials

### Creator Dashboard
- **Inquiry Management** - Review, convert, or reject project inquiries
- **Project Tracking** - Manage active projects and milestones
- **Portfolio Management** - Create, edit, and publish portfolio items
- **Milestone Uploads** - Upload drafts and deliverables

### Client Dashboard
- **Project View** - Track project progress
- **Feedback System** - Provide feedback on milestones
- **Final Approval** - Approve completed projects

### Core Workflows
- **Inquiry → Project Conversion** - Seamlessly convert inquiries to projects
- **Milestone → Feedback Loop** - Upload drafts, receive feedback, iterate
- **Testimonial Collection** - Collect and display client testimonials

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcrypt** for password hashing
- **express-validator** for validation
- **cookie-parser** for secure cookie handling

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Tailwind CSS** for vibrant styling
- **Axios** for API calls
- **React Hot Toast** for notifications

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/talenthive
JWT_SECRET=your-super-secret-jwt-key-change-this
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:3000
```

4. Start the backend server:
```bash
npm start
```

The API will be available at `http://localhost:4000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
VITE_API_URL=http://localhost:4000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🎨 UI Design

The frontend features a vibrant, modern design with:
- **Gradient backgrounds** - Beautiful color transitions
- **Smooth animations** - Hover effects and transitions
- **Responsive layout** - Works on all screen sizes
- **Intuitive navigation** - Easy-to-use interface
- **Color-coded status** - Visual project status indicators

## 📁 Project Structure

```
TalentHive/
├── Backend/
│   ├── config/          # Database configuration
│   ├── controllers/      # Route controllers
│   ├── middlewares/     # Auth, validation, error handling
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── services/        # Business logic services
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
│
└── Frontend/
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── contexts/    # React contexts
    │   ├── pages/       # Page components
    │   ├── services/    # API service layer
    │   ├── App.jsx      # Main app component
    │   └── main.jsx     # Entry point
    ├── index.html
    └── package.json
```

## 🔐 Authentication

The platform uses JWT-based authentication with httpOnly cookies for security:
- **Signup** - Choose role (Creator or Client)
- **Login** - Email and password authentication
- **Protected Routes** - Role-based access control
- **Auto-logout** - On token expiration

## 🔄 API Endpoints

### Public Endpoints
- `GET /api/public/portfolio` - List portfolio items
- `GET /api/public/portfolio/:slug` - Get portfolio item
- `POST /api/public/inquiries` - Create inquiry
- `GET /api/public/testimonials` - List testimonials (only feedback with `isPublicTestimonial: true`)

### Client Endpoints
- `GET /api/client/projects` - List client projects
- `POST /api/client/projects/:id/feedback` - Add feedback (optionally include `isPublicTestimonial: true` to request publishing)
- `POST /api/client/projects/:id/approve-final` - Approve final project

### Creator Endpoints
- `GET /api/creator/inquiries` - List inquiries
- `PATCH /api/creator/inquiries/:id` - Update inquiry status
- `POST /api/creator/inquiries/:id/convert` - Convert inquiry to project
- `GET /api/creator/projects` - List creator projects
- `GET /api/creator/projects/:projectId/feedbacks` - List feedback for a project (creators only)
- `POST /api/creator/projects/:projectId/feedback/:feedbackId/testimonial` - Set or unset `isPublicTestimonial` for a feedback (body: `{ isPublicTestimonial: true|false }`)
- `POST /api/creator/portfolio` - Create portfolio item
- `PATCH /api/creator/portfolio/:id` - Update portfolio item
- `DELETE /api/creator/portfolio/:id` - Delete portfolio item

### Auth Endpoints
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Creator Endpoints
- `GET /api/creator/inquiries` - List inquiries
- `PATCH /api/creator/inquiries/:id` - Update inquiry status
- `POST /api/creator/inquiries/:id/convert` - Convert inquiry to project
- `GET /api/creator/projects` - List creator projects
- `POST /api/creator/portfolio` - Create portfolio item
- `PATCH /api/creator/portfolio/:id` - Update portfolio item
- `DELETE /api/creator/portfolio/:id` - Delete portfolio item

### Client Endpoints
- `GET /api/client/projects` - List client projects
- `POST /api/client/projects/:id/feedback` - Add feedback
- `POST /api/client/projects/:id/approve-final` - Approve final project

### Shared Project Endpoints
- `GET /api/projects/:id` - Get project details
- `GET /api/projects/:id/milestones` - List milestones
- `POST /api/projects/:id/milestones` - Add milestone

## 🚦 Getting Started

1. **Start MongoDB** (if running locally)
2. **Start Backend**: `cd Backend && npm start`
3. **Start Frontend**: `cd Frontend && npm run dev`
4. **Visit**: `http://localhost:3000`

## 📝 Usage Flow

### For Creators:
1. Sign up as a "Creative Professional"
2. Create portfolio items to showcase your work
3. Review incoming inquiries
4. Convert inquiries to projects
5. Upload milestones and deliverables
6. Receive and respond to client feedback
7. Review project feedback and toggle testimonials (from the project feedback list)

### For Clients:
1. Sign up as a "Client"
2. Browse the portfolio gallery
3. Submit project inquiries
4. View assigned projects
5. Review milestones and provide feedback
6. When providing feedback you can optionally check **"Make this a public testimonial"** to request that your feedback be published publicly
7. Approve final deliverables

## 🎯 Future Enhancements

- Real-time messaging system
- File upload functionality
- Email notifications
- Analytics dashboard
- Payment integration
- Advanced search and filtering

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ for creative professionals


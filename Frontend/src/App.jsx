import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Public Pages
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import PortfolioDetail from './pages/PortfolioDetail'
import Contact from './pages/Contact'
import Testimonials from './pages/Testimonials'

// Auth Pages
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'

// Creator Dashboard
import CreatorDashboard from './pages/creator/Dashboard'
import CreatorInquiries from './pages/creator/Inquiries'
import CreatorProjects from './pages/creator/Projects'
import CreatorPortfolio from './pages/creator/Portfolio'

// Client Dashboard
import ClientDashboard from './pages/client/Dashboard'
import ClientProjects from './pages/client/Projects'

// Shared
import ProjectDetail from './pages/ProjectDetail'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/testimonials" element={<Testimonials />} />
              
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              {/* Creator Routes */}
              <Route path="/creator" element={<ProtectedRoute role="creator"><CreatorDashboard /></ProtectedRoute>} />
              <Route path="/creator/inquiries" element={<ProtectedRoute role="creator"><CreatorInquiries /></ProtectedRoute>} />
              <Route path="/creator/projects" element={<ProtectedRoute role="creator"><CreatorProjects /></ProtectedRoute>} />
              <Route path="/creator/portfolio" element={<ProtectedRoute role="creator"><CreatorPortfolio /></ProtectedRoute>} />
              
              {/* Client Routes */}
              <Route path="/client" element={<ProtectedRoute role="client"><ClientDashboard /></ProtectedRoute>} />
              <Route path="/client/projects" element={<ProtectedRoute role="client"><ClientProjects /></ProtectedRoute>} />
              
              {/* Shared Project Route */}
              <Route path="/projects/:id" element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App


import { Link } from 'react-router-dom'
import { FiArrowRight, FiBriefcase, FiUsers, FiMessageSquare, FiStar } from 'react-icons/fi'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-accent-500 to-purple-600 text-white py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Showcase Your Creative Work
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
            The ultimate platform for creative professionals to display portfolios, manage projects, and connect with clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/portfolio" className="btn-secondary bg-white text-primary-600 hover:bg-gray-50">
              Browse Portfolio
            </Link>
            <Link to="/contact" className="btn-primary bg-white/20 backdrop-blur-lg border-2 border-white text-white hover:bg-white/30">
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
            Everything You Need to Succeed
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiBriefcase className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Portfolio Showcase</h3>
              <p className="text-gray-600">
                Display your best work with beautiful galleries and detailed project pages.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Client Management</h3>
              <p className="text-gray-600">
                Seamlessly manage projects, track progress, and communicate with clients.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMessageSquare className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Inquiry System</h3>
              <p className="text-gray-600">
                Receive and manage project inquiries all in one place.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiStar className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Testimonials</h3>
              <p className="text-gray-600">
                Collect and showcase client feedback to build trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join creative professionals who are already showcasing their work on TalentHive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="btn-secondary bg-white text-primary-600 hover:bg-gray-50">
              Create Account
            </Link>
            <Link to="/portfolio" className="btn-primary bg-white/20 backdrop-blur-lg border-2 border-white text-white hover:bg-white/30">
              View Portfolio
              <FiArrowRight className="inline ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home


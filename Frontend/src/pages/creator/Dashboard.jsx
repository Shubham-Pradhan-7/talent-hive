import { Link } from 'react-router-dom'
import { FiBriefcase, FiInbox, FiFolder, FiImage } from 'react-icons/fi'

const CreatorDashboard = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Creator Dashboard</h1>
          <p className="text-gray-600">Manage your portfolio, inquiries, and projects</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/creator/inquiries"
            className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
          >
            <FiInbox className="text-4xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Inquiries</h3>
            <p className="text-blue-100">Manage project inquiries</p>
          </Link>

          <Link
            to="/creator/projects"
            className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700"
          >
            <FiBriefcase className="text-4xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Projects</h3>
            <p className="text-purple-100">Track active projects</p>
          </Link>

          <Link
            to="/creator/portfolio"
            className="card bg-gradient-to-br from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700"
          >
            <FiImage className="text-4xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Portfolio</h3>
            <p className="text-pink-100">Manage your work</p>
          </Link>

          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <FiFolder className="text-4xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Analytics</h3>
            <p className="text-green-100">Coming soon</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreatorDashboard


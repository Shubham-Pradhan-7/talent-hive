import { Link } from 'react-router-dom'
import { FiBriefcase, FiMessageSquare, FiStar } from 'react-icons/fi'

const ClientDashboard = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Client Dashboard</h1>
          <p className="text-gray-600">Manage your projects and provide feedback on work-in-progress.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/client/projects"
            className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
          >
            <FiBriefcase className="text-4xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">My Projects</h3>
            <p className="text-blue-100">View and manage your projects</p>
          </Link>

          <Link
            to="/client/projects"
            className="card bg-gradient-to-br from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700"
          >
            <FiStar className="text-4xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Feedback</h3>
            <p className="text-pink-100">Open a project to give feedback on milestones.</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ClientDashboard


import { useState, useEffect } from 'react'
import { clientAPI } from '../../services/api'
import { FiBriefcase, FiClock, FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const ClientProjects = () => {
  const navigate = useNavigate()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      setLoading(true)
      const res = await clientAPI.listProjects()
      setProjects(res.data.projects)
    } catch (error) {
      toast.error('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  const handleApproveFinal = async (projectId) => {
    if (!window.confirm('Are you sure you want to mark this project as completed?')) return
    try {
      await clientAPI.approveFinal(projectId)
      toast.success('Project marked as completed!')
      loadProjects()
    } catch (error) {
      toast.error('Failed to approve project')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-700'
      case 'in_progress':
        return 'bg-blue-100 text-blue-700'
      case 'revision':
        return 'bg-yellow-100 text-yellow-700'
      case 'completed':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">My Projects</h1>
          <p className="text-gray-600">Track the progress of your projects</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <FiBriefcase className="text-6xl text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 mb-4">No projects yet</p>
            <p className="text-gray-500">Submit an inquiry to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project._id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                {project.updatedAt && (
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <FiClock className="mr-2" />
                    <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                  </div>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/projects/${project._id}`)}
                    className="btn-primary flex-1 flex items-center justify-center space-x-2"
                  >
                    <span>View Details</span>
                    <FiArrowRight />
                  </button>
                  {project.status === 'in_progress' && (
                    <button
                      onClick={() => handleApproveFinal(project._id)}
                      className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors flex items-center"
                      title="Approve as Final"
                    >
                      <FiCheckCircle />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ClientProjects


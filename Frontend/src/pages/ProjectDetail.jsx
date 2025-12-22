import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { projectAPI, clientAPI, creatorAPI } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import { FiClock, FiUser, FiPlus, FiStar, FiMessageSquare, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'

const ProjectDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const isCreator = user?.role === 'creator'
  const isClient = user?.role === 'client'

  const [project, setProject] = useState(null)
  const [milestones, setMilestones] = useState([])
  const [loading, setLoading] = useState(true)
  const [showMilestoneForm, setShowMilestoneForm] = useState(false)
  const [showFeedbackForm, setShowFeedbackForm] = useState(false)
  const [milestoneForm, setMilestoneForm] = useState({ title: '', notes: '', files: '' })
  const [feedbackForm, setFeedbackForm] = useState({ rating: 5, comment: '', milestoneIndex: null, isPublicTestimonial: false })
  const [projectFeedbacks, setProjectFeedbacks] = useState([])

  useEffect(() => {
    loadProject()
    loadMilestones()
  }, [id])

  const loadProject = async () => {
    try {
      setLoading(true)
      const res = await projectAPI.getProject(id)
      setProject(res.data.project)
      // always load feedbacks so both client and creator can see them
      loadProjectFeedbacks(res.data.project._id)
    } catch (error) {
      toast.error('Failed to load project')
    } finally {
      setLoading(false)
    }
  }

  const loadMilestones = async () => {
    try {
      const res = await projectAPI.listMilestones(id)
      setMilestones(res.data.milestones || [])
    } catch (error) {
      // Silently fail
    }
  }

  const loadProjectFeedbacks = async (projectId) => {
    try {
      const res = await projectAPI.listFeedbacks(projectId)
      setProjectFeedbacks(res.data.feedbacks || [])
    } catch (error) {
      // ignore
    }
  }

  const handleToggleTestimonial = async (feedbackId, current) => {
    try {
      await creatorAPI.toggleFeedbackTestimonial(project._id, feedbackId, { isPublicTestimonial: !current })
      toast.success('Testimonial status updated')
      loadProjectFeedbacks(project._id)
    } catch (error) {
      toast.error('Failed to update testimonial status')
    }
  }

  const handleAddMilestone = async (e) => {
    e.preventDefault()
    try {
      await projectAPI.addMilestone(id, {
        ...milestoneForm,
        files: milestoneForm.files.split(',').map(f => f.trim()).filter(Boolean),
      })
      toast.success('Milestone added!')
      setShowMilestoneForm(false)
      setMilestoneForm({ title: '', notes: '', files: '' })
      loadMilestones()
    } catch (error) {
      toast.error('Failed to add milestone')
    }
  }

  const handleAddFeedback = async (e) => {
    e.preventDefault()
    try {
      await clientAPI.addFeedback(id, feedbackForm)
      toast.success('Feedback submitted!')
      setShowFeedbackForm(false)
      setFeedbackForm({ rating: 5, comment: '', milestoneIndex: null, isPublicTestimonial: false })
      // reload feedbacks so both roles can see the new one
      if (project?._id) {
        loadProjectFeedbacks(project._id)
      }
    } catch (error) {
      toast.error('Failed to submit feedback')
    }
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <FiStar
        key={i}
        className={`${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Project not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2 gradient-text">{project.title}</h1>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center">
                  <FiUser className="mr-2" />
                  <span>{project.client?.name || 'Client'}</span>
                </div>
                {project.updatedAt && (
                  <div className="flex items-center">
                    <FiClock className="mr-2" />
                    <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
            <span className={`px-4 py-2 rounded-full font-medium ${getStatusColor(project.status)}`}>
              {project.status}
            </span>
          </div>
          <p className="text-gray-700 whitespace-pre-line">{project.description}</p>
        </div>

        {/* Milestones Section */}
        <div className="card mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Milestones</h2>
            {isCreator && (
              <button
                onClick={() => setShowMilestoneForm(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <FiPlus />
                <span>Add Milestone</span>
              </button>
            )}
          </div>

          {milestones.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No milestones yet</p>
          ) : (
            <div className="space-y-4">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="border-2 border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{milestone.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      milestone.status === 'approved' ? 'bg-green-100 text-green-700' :
                      milestone.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {milestone.status}
                    </span>
                  </div>
                  {milestone.notes && (
                    <p className="text-gray-600 mb-3">{milestone.notes}</p>
                  )}
                  {milestone.files && milestone.files.length > 0 && (
                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-700 mb-1">Files:</p>
                      <div className="flex flex-wrap gap-2">
                        {milestone.files.map((file, fileIdx) => (
                          <a
                            key={fileIdx}
                            href={file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 bg-primary-100 text-primary-700 rounded-lg text-sm hover:bg-primary-200"
                          >
                            File {fileIdx + 1}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  {milestone.submittedAt && (
                    <p className="text-sm text-gray-500">
                      Submitted {new Date(milestone.submittedAt).toLocaleDateString()}
                    </p>
                  )}
                  {isClient && milestone.status === 'submitted' && (
                    <button
                      onClick={() => {
                        setFeedbackForm({ ...feedbackForm, milestoneIndex: idx })
                        setShowFeedbackForm(true)
                      }}
                      className="mt-3 btn-secondary flex items-center space-x-2"
                    >
                      <FiMessageSquare />
                      <span>Provide Feedback</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Feedback</h2>
          </div>
          {projectFeedbacks.length === 0 ? (
            <p className="text-center text-gray-600 py-6">No feedback yet</p>
          ) : (
            <div className="space-y-4">
              {projectFeedbacks.map((f) => (
                <div key={f._id} className="border p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex text-xl mb-2">{renderStars(f.rating || 5)}</div>
                      <p className="text-gray-700 italic">"{f.comment}"</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {f.from?.name || 'Client'} • {f.createdAt && new Date(f.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {isCreator && (
                      <div className="flex flex-col items-end">
                        <button
                          onClick={() => handleToggleTestimonial(f._id, f.isPublicTestimonial)}
                          className={`btn-secondary ${f.isPublicTestimonial ? 'bg-yellow-100 text-yellow-700' : ''}`}
                        >
                          {f.isPublicTestimonial ? 'Remove Testimonial' : 'Make Testimonial'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Milestone Modal */}
        {showMilestoneForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-2xl font-bold mb-4">Add Milestone</h3>
              <form onSubmit={handleAddMilestone} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    value={milestoneForm.title}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, title: e.target.value })}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={milestoneForm.notes}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, notes: e.target.value })}
                    rows={4}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">File URLs (comma-separated)</label>
                  <input
                    type="text"
                    value={milestoneForm.files}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, files: e.target.value })}
                    className="input-field"
                    placeholder="https://example.com/file1.jpg, https://example.com/file2.jpg"
                  />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="btn-primary flex-1">Add Milestone</button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowMilestoneForm(false)
                      setMilestoneForm({ title: '', notes: '', files: '' })
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Feedback Modal */}
        {showFeedbackForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-2xl font-bold mb-4">Provide Feedback</h3>
              <form onSubmit={handleAddFeedback} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setFeedbackForm({ ...feedbackForm, rating })}
                        className={`text-2xl ${
                          feedbackForm.rating >= rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        <FiStar className={feedbackForm.rating >= rating ? 'fill-current' : ''} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comment *</label>
                  <textarea
                    value={feedbackForm.comment}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, comment: e.target.value })}
                    required
                    minLength={3}
                    rows={4}
                    className="input-field"
                    placeholder="Share your thoughts..."
                  />
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <label className="flex items-center space-x-2">
                    <input
                      id="public-testimonial"
                      type="checkbox"
                      checked={feedbackForm.isPublicTestimonial}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, isPublicTestimonial: e.target.checked })}
                      className="h-4 w-4"
                    />
                    <span className="text-sm text-gray-700">Make this a public testimonial</span>
                  </label>
                </div>

                <div className="flex gap-3">
                  <button type="submit" className="btn-primary flex-1 flex items-center justify-center space-x-2">
                    <FiCheck />
                    <span>Submit Feedback</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowFeedbackForm(false)
                      setFeedbackForm({ rating: 5, comment: '', milestoneIndex: null, isPublicTestimonial: false })
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectDetail


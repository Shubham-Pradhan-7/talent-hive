import { useState, useEffect } from 'react'
import { creatorAPI } from '../../services/api'
import { FiMail, FiCheck, FiX, FiArrowRight, FiClock } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const CreatorInquiries = () => {
  const navigate = useNavigate()
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const [showConvertModal, setShowConvertModal] = useState(false)
  const [projectTitle, setProjectTitle] = useState('')

  useEffect(() => {
    loadInquiries()
  }, [])

  const loadInquiries = async () => {
    try {
      setLoading(true)
      const res = await creatorAPI.listInquiries()
      setInquiries(res.data.inquiries)
    } catch (error) {
      toast.error('Failed to load inquiries')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await creatorAPI.updateInquiryStatus(id, status)
      toast.success(`Inquiry marked as ${status}`)
      loadInquiries()
    } catch (error) {
      toast.error('Failed to update inquiry status')
    }
  }

  const handleConvert = async () => {
    try {
      await creatorAPI.convertInquiry(selectedInquiry._id, { title: projectTitle || undefined })
      toast.success('Inquiry converted to project!')
      setShowConvertModal(false)
      setSelectedInquiry(null)
      setProjectTitle('')
      loadInquiries()
      navigate('/creator/projects')
    } catch (error) {
      toast.error('Failed to convert inquiry')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-700'
      case 'reviewed':
        return 'bg-yellow-100 text-yellow-700'
      case 'converted':
        return 'bg-green-100 text-green-700'
      case 'rejected':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Project Inquiries</h1>
          <p className="text-gray-600">Review and manage incoming project inquiries</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : inquiries.length === 0 ? (
          <div className="text-center py-20">
            <FiMail className="text-6xl text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600">No inquiries yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inquiry) => (
              <div key={inquiry._id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold">{inquiry.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(inquiry.status)}`}>
                        {inquiry.status}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-2">
                      <FiMail className="mr-2" />
                      <span>{inquiry.email}</span>
                      {inquiry.createdAt && (
                        <>
                          <FiClock className="ml-4 mr-2" />
                          <span>{new Date(inquiry.createdAt).toLocaleDateString()}</span>
                        </>
                      )}
                    </div>
                    {inquiry.budget && (
                      <p className="text-gray-600 mb-2">Budget: {inquiry.budget}</p>
                    )}
                    {inquiry.timeline && (
                      <p className="text-gray-600 mb-2">Timeline: {inquiry.timeline}</p>
                    )}
                    <p className="text-gray-700 mt-3">{inquiry.message}</p>
                  </div>
                </div>

                {inquiry.status === 'new' && (
                  <div className="flex gap-3 mt-4 pt-4 border-t">
                    <button
                      onClick={() => {
                        setSelectedInquiry(inquiry)
                        setShowConvertModal(true)
                      }}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <FiCheck />
                      <span>Convert to Project</span>
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(inquiry._id, 'reviewed')}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <FiClock />
                      <span>Mark as Reviewed</span>
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(inquiry._id, 'rejected')}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex items-center space-x-2"
                    >
                      <FiX />
                      <span>Reject</span>
                    </button>
                  </div>
                )}

                {inquiry.status === 'converted' && inquiry.linkedProject && (
                  <div className="mt-4 pt-4 border-t">
                    <button
                      onClick={() => navigate(`/projects/${inquiry.linkedProject}`)}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <FiArrowRight />
                      <span>View Project</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Convert Modal */}
        {showConvertModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-2xl font-bold mb-4">Convert to Project</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Title (Optional)
                </label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="input-field"
                  placeholder="Leave empty to use default"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleConvert}
                  className="btn-primary flex-1"
                >
                  Convert
                </button>
                <button
                  onClick={() => {
                    setShowConvertModal(false)
                    setSelectedInquiry(null)
                    setProjectTitle('')
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CreatorInquiries


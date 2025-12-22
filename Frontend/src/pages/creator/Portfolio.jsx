import { useState, useEffect } from 'react'
import { creatorAPI } from '../../services/api'
import { FiPlus, FiEdit, FiTrash2, FiImage, FiSave } from 'react-icons/fi'
import toast from 'react-hot-toast'

const CreatorPortfolio = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    coverImage: '',
    tags: '',
    status: 'draft',
  })

  useEffect(() => {
    loadPortfolio()
  }, [])

  const loadPortfolio = async () => {
    try {
      setLoading(true)
      const res = await creatorAPI.listPortfolioItems()
      setItems(res.data.items || [])
    } catch (error) {
      toast.error('Failed to load portfolio items')
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingItem) {
        await creatorAPI.updatePortfolioItem(editingItem._id, {
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        })
        toast.success('Portfolio item updated!')
      } else {
        await creatorAPI.createPortfolioItem({
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        })
        toast.success('Portfolio item created!')
      }
      setShowForm(false)
      setEditingItem(null)
      setFormData({
        title: '',
        slug: '',
        description: '',
        coverImage: '',
        tags: '',
        status: 'draft',
      })
      loadPortfolio()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save portfolio item')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return
    try {
      await creatorAPI.deletePortfolioItem(id)
      toast.success('Portfolio item deleted!')
      loadPortfolio()
    } catch (error) {
      toast.error('Failed to delete portfolio item')
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({
      title: item.title || '',
      slug: item.slug || '',
      description: item.description || '',
      coverImage: item.coverImage || '',
      tags: item.tags?.join(', ') || '',
      status: item.status || 'draft',
    })
    setShowForm(true)
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 gradient-text">My Portfolio</h1>
            <p className="text-gray-600">Manage your portfolio items</p>
          </div>
          <button
            onClick={() => {
              setShowForm(true)
              setEditingItem(null)
              setFormData({
                title: '',
                slug: '',
                description: '',
                coverImage: '',
                tags: '',
                status: 'draft',
              })
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <FiPlus />
            <span>Add Item</span>
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-2xl font-bold mb-4">
                {editingItem ? 'Edit Portfolio Item' : 'Create Portfolio Item'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Slug *</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    required
                    className="input-field"
                    placeholder="my-awesome-project"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cover Image URL</label>
                  <input
                    type="url"
                    value={formData.coverImage}
                    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="input-field"
                    placeholder="design, branding, web"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="input-field"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="btn-primary flex items-center space-x-2">
                    <FiSave />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditingItem(null)
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Portfolio Items */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <FiImage className="text-6xl text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 mb-4">No portfolio items yet</p>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary"
            >
              Create Your First Item
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item._id} className="card">
                {item.coverImage && (
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    item.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {item.status}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg"
                    >
                      <FiEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CreatorPortfolio


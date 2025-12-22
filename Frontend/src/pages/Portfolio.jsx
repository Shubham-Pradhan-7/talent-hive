import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { publicAPI } from '../services/api'
import { FiSearch, FiTag } from 'react-icons/fi'
import toast from 'react-hot-toast'

const Portfolio = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [allTags, setAllTags] = useState([])

  useEffect(() => {
    loadPortfolio()
  }, [search, selectedTags])

  const loadPortfolio = async () => {
    try {
      setLoading(true)
      const params = {}
      if (search) params.search = search
      if (selectedTags.length > 0) params.tags = selectedTags.join(',')
      
      const res = await publicAPI.listPortfolio(params)
      setItems(res.data.items)
      
      // Extract unique tags
      const tags = new Set()
      res.data.items.forEach(item => {
        item.tags?.forEach(tag => tags.add(tag))
      })
      setAllTags(Array.from(tags))
    } catch (error) {
      toast.error('Failed to load portfolio')
    } finally {
      setLoading(false)
    }
  }

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 gradient-text">Portfolio Gallery</h1>
          <p className="text-xl text-gray-600">Explore amazing creative work from talented professionals</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-12"
            />
          </div>
          
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-full flex items-center space-x-2 transition-all ${
                    selectedTags.includes(tag)
                      ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary-500'
                  }`}
                >
                  <FiTag />
                  <span>{tag}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Portfolio Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No portfolio items found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map(item => (
              <Link
                key={item._id}
                to={`/portfolio/${item.slug}`}
                className="card group overflow-hidden"
              >
                {item.coverImage && (
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Portfolio


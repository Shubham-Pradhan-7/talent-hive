import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { publicAPI } from '../services/api'
import { FiCalendar, FiTag, FiArrowLeft } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const PortfolioDetail = () => {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadItem()
  }, [slug])

  const loadItem = async () => {
    try {
      setLoading(true)
      const res = await publicAPI.getPortfolioItem(slug)
      setItem(res.data.item)
    } catch (error) {
      toast.error('Failed to load portfolio item')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Portfolio item not found</p>
          <Link to="/portfolio" className="btn-primary">Back to Portfolio</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/portfolio"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <FiArrowLeft className="mr-2" />
          Back to Portfolio
        </Link>

        <div className="card">
          {item.coverImage && (
            <div className="mb-6 rounded-lg overflow-hidden">
              <img
                src={item.coverImage}
                alt={item.title}
                className="w-full h-96 object-cover"
              />
            </div>
          )}

          <h1 className="text-4xl font-bold mb-4 gradient-text">{item.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-600">
            {item.createdAt && (
              <div className="flex items-center">
                <FiCalendar className="mr-2" />
                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
            )}
            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700 rounded-full text-sm flex items-center"
                  >
                    <FiTag className="mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="prose max-w-none mb-8">
            <p className="text-lg text-gray-700 whitespace-pre-line">{item.description}</p>
          </div>

          {item.media && item.media.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {item.media.map((media, idx) => (
                  <div key={idx} className="rounded-lg overflow-hidden">
                    {media.type === 'image' ? (
                      <img
                        src={media.url}
                        alt={`${item.title} - ${idx + 1}`}
                        className="w-full h-64 object-cover"
                      />
                    ) : (
                      <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500">Media {idx + 1}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t pt-6">
            <Link to="/contact" className="btn-primary">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioDetail


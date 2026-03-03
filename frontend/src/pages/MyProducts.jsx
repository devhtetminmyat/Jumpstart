import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productsAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

export default function MyProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => { loadProducts() }, [])

  const loadProducts = () => {
    setLoading(true)
    productsAPI.list()
      .then(res => setProducts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    setDeletingId(id)
    try {
      await productsAPI.delete(id)
      setProducts(p => p.filter(item => item.id !== id))
    } catch {
      alert('Failed to delete.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#FAFAFA]">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-bold text-3xl text-[#111] mb-0.5">My Products</h1>
            <p className="text-[#999] text-sm">{products.length} products in your store</p>
          </div>
          <Link
            to="/dashboard/add-product"
            className="flex items-center gap-2 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all hover:opacity-90 hover:-translate-y-px shadow-md"
            style={{ background: '#E8521A' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-28">
            <div className="w-8 h-8 border-2 border-[#E8521A] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
              style={{ background: '#FFF0EB', color: '#E8521A' }}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-xl text-[#111] mb-2">No products yet</h3>
            <p className="text-[#999] text-sm mb-6 max-w-xs">Upload your first product image and let AI create the listing.</p>
            <Link
              to="/dashboard/add-product"
              className="text-white font-semibold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-all shadow-md"
              style={{ background: '#E8521A' }}
            >
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map(product => (
              <div
                key={product.id}
                className="group bg-white border border-[#EBEBEB] rounded-2xl overflow-hidden hover:border-[#D5D5D5] hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="aspect-[4/3] bg-[#F5F5F5] relative overflow-hidden">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">📦</div>
                  )}
                  {/* Stock badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[10px] font-bold px-2 py-1 rounded-full"
                      style={
                        product.stock > 0
                          ? { background: '#ECFDF5', color: '#059669' }
                          : { background: '#FEF2F2', color: '#DC2626' }
                      }
                    >
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </div>
                  {/* Delete btn */}
                  <button
                    onClick={() => handleDelete(product.id)}
                    disabled={deletingId === product.id}
                    className="absolute top-3 right-3 w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center text-[#BBB] hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-50"
                  >
                    {deletingId === product.id ? (
                      <div className="w-3.5 h-3.5 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin" />
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-semibold text-[#111] text-sm leading-snug mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-[#BBB] text-xs line-clamp-2 mb-4 leading-relaxed">{product.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#F5F5F5]">
                    <span className="font-display font-bold text-xl text-[#111]">${product.price}</span>
                    <span className="text-[#BBB] text-xs">
                      {new Date(product.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

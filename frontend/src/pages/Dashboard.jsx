import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { productsAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

export default function Dashboard() {
  const { vendor } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    productsAPI.list()
      .then(res => setProducts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const stats = [
    {
      label: 'Total Products',
      value: products.length,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      color: '#E8521A',
      bg: '#FFF0EB',
    },
    {
      label: 'In Stock',
      value: products.filter(p => p.stock > 0).length,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 13l4 4L19 7" />
        </svg>
      ),
      color: '#059669',
      bg: '#ECFDF5',
    },
    {
      label: 'Out of Stock',
      value: products.filter(p => p.stock === 0).length,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: '#DC2626',
      bg: '#FEF2F2',
    },
  ]

  return (
    <div className="flex min-h-screen bg-[#FAFAFA]">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[#999] text-sm mb-0.5">Good morning,</p>
          <h1 className="font-display font-bold text-3xl text-[#111]">{vendor?.name} 👋</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white border border-[#EBEBEB] rounded-2xl p-6 hover:border-[#D5D5D5] transition-colors">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[#999] text-sm font-medium">{stat.label}</p>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: stat.bg, color: stat.color }}>
                  {stat.icon}
                </div>
              </div>
              <p className="font-display font-bold text-4xl text-[#111]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mb-8">
          <h2 className="font-semibold text-[#111] text-base mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/dashboard/add-product"
              className="group bg-white border border-[#EBEBEB] hover:border-[#E8521A]/30 rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                style={{ background: '#FFF0EB', color: '#E8521A' }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="font-semibold text-[#111] mb-1">Add New Product</h3>
              <p className="text-[#999] text-sm">Upload an image — AI writes the listing.</p>
            </Link>

            <Link
              to="/dashboard/products"
              className="group bg-white border border-[#EBEBEB] hover:border-[#CCCCCC] rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] flex items-center justify-center mb-4 transition-transform group-hover:scale-110 text-[#555]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </div>
              <h3 className="font-semibold text-[#111] mb-1">View My Products</h3>
              <p className="text-[#999] text-sm">Manage your {products.length} listed products.</p>
            </Link>
          </div>
        </div>

        {/* Recent products */}
        {!loading && products.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#111] text-base">Recent Products</h2>
              <Link to="/dashboard/products" className="text-xs text-[#E8521A] hover:underline">View all</Link>
            </div>
            <div className="bg-white border border-[#EBEBEB] rounded-2xl overflow-hidden">
              {products.slice(0, 5).map((product, i) => (
                <div
                  key={product.id}
                  className={`flex items-center gap-4 p-4 ${i !== 0 ? 'border-t border-[#F5F5F5]' : ''}`}
                >
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="w-11 h-11 rounded-lg object-cover bg-[#F5F5F5]" />
                  ) : (
                    <div className="w-11 h-11 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-lg">📦</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#111] text-sm truncate">{product.name}</p>
                    <p className="text-[#BBB] text-xs">Stock: {product.stock}</p>
                  </div>
                  <span className="font-display font-bold text-[#111] text-base">${product.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="bg-white border border-[#EBEBEB] rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="font-semibold text-[#111] mb-2">No products yet</h3>
            <p className="text-[#999] text-sm mb-5">Add your first product to get started.</p>
            <Link
              to="/dashboard/add-product"
              className="inline-block text-white font-semibold px-6 py-2.5 rounded-lg text-sm"
              style={{ background: '#E8521A' }}
            >
              Add Product
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}

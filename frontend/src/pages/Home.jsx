import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    price: '$129.99',
    store: 'TechNova Store',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Premium Minimalist Leather Wallet',
    price: '$49.99',
    store: 'Craft & Co.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    badge: null,
  },
  {
    id: 3,
    name: 'Ergonomic Mesh Office Chair',
    price: '$299.00',
    store: 'WorkSpace Plus',
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80',
    badge: 'New',
  },
  {
    id: 4,
    name: 'Ceramic Pour-Over Coffee Set',
    price: '$79.00',
    store: 'Brew Collective',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    badge: null,
  },
  {
    id: 5,
    name: 'Mechanical Keyboard TKL RGB',
    price: '$159.99',
    store: 'TechNova Store',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80',
    badge: 'Hot',
  },
  {
    id: 6,
    name: 'Leather Crossbody Handbag',
    price: '$89.00',
    store: 'Style Studio',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    badge: null,
  },
  {
    id: 7,
    name: 'Stainless Steel Water Bottle',
    price: '$35.00',
    store: 'EcoLiving Co.',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    badge: 'Eco',
  },
  {
    id: 8,
    name: 'Luxury Scented Candle Set',
    price: '$55.00',
    store: 'Bloom & Co.',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1603905267793-e85ccc3b5cc1?w=600&q=80',
    badge: null,
  },
]

const FEATURES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Upload an Image',
    desc: 'Just drop your product photo — that\'s the only required step.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'AI Generates Listing',
    desc: 'YOLOv8 detects your product and writes the perfect name & description.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 13l4 4L19 7" />
      </svg>
    ),
    title: 'Review & Publish',
    desc: 'Edit if needed, set a price, and go live in seconds.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="pt-36 pb-28 px-6 bg-[#FDF8F5] relative overflow-hidden">
        {/* subtle pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#E8521A 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />

        <div className="max-w-5xl mx-auto text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-[#E8521A]/20 text-[#E8521A] text-xs font-semibold px-4 py-1.5 rounded-full mb-8 animate-fade-in shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8521A] animate-pulse" />
            AI-Powered Product Listings
          </div>

          <h1 className="font-display text-6xl md:text-7xl font-bold text-[#111] leading-[1.08] tracking-tight mb-6 animate-fade-up">
            Your store,{' '}
            <em className="not-italic" style={{ color: '#E8521A' }}>
              live in minutes.
            </em>
          </h1>

          <p className="text-[#666] text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-100 font-light">
            Upload a product photo. Our AI does the rest — generates the name, description, everything. No writing, no guessing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-up delay-200">
            <Link
              to="/stores"
              className="text-white font-semibold px-8 py-4 rounded-xl text-sm transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
              style={{ background: '#E8521A', boxShadow: '0 8px 24px rgba(232,82,26,0.3)' }}
            >
              Open Your Store Free
            </Link>
            <a
              href="#products"
              className="text-[#555] font-medium px-8 py-4 rounded-xl text-sm border border-[#E0E0E0] bg-white hover:border-[#ccc] transition-all hover:-translate-y-0.5"
            >
              Browse Products ↓
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-12 mt-16 animate-fade-up delay-300">
            {[
              { value: '2,400+', label: 'Active Vendors' },
              { value: '48k+', label: 'Products Listed' },
              { value: '< 60s', label: 'To Go Live' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display font-bold text-3xl text-[#111]">{s.value}</p>
                <p className="text-[#999] text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6 bg-white border-b border-[#F0F0F0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#E8521A] text-xs font-bold uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="font-display font-bold text-4xl text-[#111]">Three steps to selling</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="text-center group">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all group-hover:-translate-y-1"
                  style={{ background: '#FFF0EB', color: '#E8521A' }}
                >
                  {f.icon}
                </div>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center" style={{ background: '#E8521A' }}>
                    {i + 1}
                  </span>
                  <h3 className="font-semibold text-[#111] text-base">{f.title}</h3>
                </div>
                <p className="text-[#777] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS GRID ── */}
      <section id="products" className="py-24 px-6 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#E8521A] text-xs font-bold uppercase tracking-widest mb-2">Featured</p>
              <h2 className="font-display font-bold text-4xl text-[#111]">Trending Products</h2>
            </div>
            <Link to="/stores" className="text-sm text-[#999] hover:text-[#E8521A] transition-colors font-medium">
              Become a vendor →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((product, i) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#EBEBEB] hover:border-[#D5D5D5] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-[#F5F5F5]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {product.badge && (
                    <span
                      className="absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-full"
                      style={{ background: '#E8521A' }}
                    >
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                      <svg className="w-4 h-4 text-[#555]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <p className="text-[#BBB] text-[11px] font-medium uppercase tracking-wide mb-1">{product.category}</p>
                  <h3 className="text-[#111] font-semibold text-sm leading-snug mb-3 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-lg text-[#111]">{product.price}</span>
                    <span className="text-[#BBB] text-[11px]">{product.store}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-3xl px-12 py-16 text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #FDF0EB 0%, #FFF8F5 100%)' }}
          >
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-10" style={{ background: '#E8521A' }} />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-10" style={{ background: '#F97316' }} />

            <div className="relative">
              <h2 className="font-display font-bold text-5xl text-[#111] mb-4">
                Ready to sell?
              </h2>
              <p className="text-[#666] text-lg mb-8 max-w-xl mx-auto font-light">
                Upload your product image and let our AI create the perfect listing. Start free, no credit card needed.
              </p>
              <Link
                to="/stores"
                className="inline-flex items-center gap-2 text-white font-semibold px-10 py-4 rounded-xl text-sm transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
                style={{ background: '#E8521A', boxShadow: '0 8px 24px rgba(232,82,26,0.3)' }}
              >
                Create Your Store
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EBEBEB] py-8 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="font-display font-bold text-lg text-[#111]">
            Jump<span style={{ color: '#E8521A' }}>start</span>
          </span>
          <p className="text-[#BBB] text-sm">© 2024 Jumpstart. AI-powered commerce.</p>
        </div>
      </footer>
    </div>
  )
}
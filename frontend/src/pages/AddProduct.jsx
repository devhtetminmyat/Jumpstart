import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { aiAPI, productsAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

export default function AddProduct() {
  const navigate = useNavigate()
  const fileRef = useRef(null)

  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')
  const [detectedObjects, setDetectedObjects] = useState([])
  const [aiDone, setAiDone] = useState(false)

  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '' })
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleImageChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    setAiError('')
    setAiDone(false)
    setDetectedObjects([])
    setForm(f => ({ ...f, name: '', description: '' }))

    setAiLoading(true)
    try {
      const result = await aiAPI.generateProduct(file)
      setForm(f => ({ ...f, name: result.name, description: result.description }))
      if (result.detected_objects?.length) setDetectedObjects(result.detected_objects)
      setAiDone(true)
    } catch {
      setAiError('AI service is not running. Fill in manually or start the AI service on port 8001.')
    } finally {
      setAiLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setSaveError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!imageFile) { setSaveError('Please upload a product image.'); return }
    setSaving(true)
    setSaveError('')

    try {
      const data = new FormData()
      data.append('image', imageFile)
      data.append('name', form.name)
      data.append('description', form.description)
      data.append('price', form.price)
      data.append('stock', form.stock)

      await productsAPI.create(data)
      setSaved(true)
      setTimeout(() => navigate('/dashboard/products'), 1000)
    } catch (err) {
      setSaveError(err.response?.data?.image?.[0] || err.response?.data?.price?.[0] || 'Failed to save. Try again.')
    } finally {
      setSaving(false)
    }
  }

  const clearImage = () => {
    setImagePreview(null)
    setImageFile(null)
    setAiDone(false)
    setDetectedObjects([])
    setForm(f => ({ ...f, name: '', description: '' }))
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="flex min-h-screen bg-[#FAFAFA]">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display font-bold text-3xl text-[#111] mb-1">Add Product</h1>
            <p className="text-[#999] text-sm">Upload an image — AI generates name & description instantly.</p>
          </div>

          {/* Success banner */}
          {saved && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Product saved! Redirecting to your products...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Image upload card */}
            <div className="bg-white border border-[#EBEBEB] rounded-2xl p-6">
              <label className="block text-[#555] text-xs font-bold mb-4 uppercase tracking-widest">
                Product Image <span style={{ color: '#E8521A' }}>*</span>
              </label>

              {!imagePreview ? (
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="w-full border-2 border-dashed border-[#E0E0E0] hover:border-[#E8521A]/40 rounded-2xl p-14 flex flex-col items-center gap-3 transition-all group hover:bg-[#FFF8F5]"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ background: '#FFF0EB', color: '#E8521A' }}
                  >
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-[#555] text-sm font-semibold">Click to upload image</p>
                    <p className="text-[#BBB] text-xs mt-1">PNG, JPG, WEBP up to 10MB</p>
                  </div>
                </button>
              ) : (
                <div className="relative rounded-xl overflow-hidden">
                  <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute top-3 right-3 w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center text-[#555] hover:text-red-500 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <div className="absolute bottom-3 left-3">
                    <span className="bg-white text-[#111] text-xs font-semibold px-2.5 py-1 rounded-full shadow">
                      Image uploaded
                    </span>
                  </div>
                </div>
              )}

              <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </div>

            {/* AI Status */}
            {aiLoading && (
              <div className="bg-[#FFF8F5] border border-[#E8521A]/20 rounded-xl px-5 py-4 flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-[#E8521A]/30 border-t-[#E8521A] rounded-full animate-spin flex-shrink-0" />
                <div>
                  <p className="text-[#E8521A] text-sm font-semibold">Analyzing with AI...</p>
                  <p className="text-[#E8521A]/60 text-xs">YOLOv8 is detecting your product</p>
                </div>
              </div>
            )}

            {aiDone && !aiLoading && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-3 flex items-center gap-2.5">
                <svg className="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-emerald-700 text-sm font-medium">AI generated your listing — review and edit below</p>
              </div>
            )}

            {aiError && (
              <div className="bg-amber-50 border border-amber-200 text-amber-700 text-sm px-4 py-3 rounded-xl">
                ⚠️ {aiError}
              </div>
            )}

            {detectedObjects.length > 0 && !aiLoading && (
              <div className="flex items-center flex-wrap gap-2">
                <span className="text-[#BBB] text-xs font-medium">Detected:</span>
                {detectedObjects.map(obj => (
                  <span
                    key={obj}
                    className="text-xs font-medium px-2.5 py-1 rounded-full border"
                    style={{ background: '#FFF0EB', color: '#E8521A', borderColor: '#E8521A30' }}
                  >
                    {obj}
                  </span>
                ))}
              </div>
            )}

            {/* Product Name */}
            <div className="bg-white border border-[#EBEBEB] rounded-2xl p-6">
              <label className="block text-[#555] text-xs font-bold mb-2 uppercase tracking-widest flex items-center gap-2">
                Product Name
                {form.name && (
                  <span className="text-[#E8521A] text-[10px] font-semibold bg-[#FFF0EB] px-2 py-0.5 rounded-full normal-case tracking-normal">
                    ✨ AI Generated
                  </span>
                )}
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Will be auto-filled after image upload..."
                className="w-full border border-[#EBEBEB] focus:border-[#E8521A] rounded-xl px-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC] bg-[#FAFAFA] focus:bg-white"
              />
            </div>

            {/* Description */}
            <div className="bg-white border border-[#EBEBEB] rounded-2xl p-6">
              <label className="block text-[#555] text-xs font-bold mb-2 uppercase tracking-widest flex items-center gap-2">
                Description
                {form.description && (
                  <span className="text-[#E8521A] text-[10px] font-semibold bg-[#FFF0EB] px-2 py-0.5 rounded-full normal-case tracking-normal">
                    ✨ AI Generated
                  </span>
                )}
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Will be auto-filled after image upload..."
                className="w-full border border-[#EBEBEB] focus:border-[#E8521A] rounded-xl px-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC] resize-none bg-[#FAFAFA] focus:bg-white"
              />
            </div>

            {/* Price & Stock */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-[#EBEBEB] rounded-2xl p-6">
                <label className="block text-[#555] text-xs font-bold mb-2 uppercase tracking-widest">Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#BBB] text-sm font-medium">$</span>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    className="w-full border border-[#EBEBEB] focus:border-[#E8521A] rounded-xl pl-8 pr-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC] bg-[#FAFAFA] focus:bg-white"
                  />
                </div>
              </div>
              <div className="bg-white border border-[#EBEBEB] rounded-2xl p-6">
                <label className="block text-[#555] text-xs font-bold mb-2 uppercase tracking-widest">Stock Qty</label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="0"
                  className="w-full border border-[#EBEBEB] focus:border-[#E8521A] rounded-xl px-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC] bg-[#FAFAFA] focus:bg-white"
                />
              </div>
            </div>

            {saveError && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                {saveError}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={saving || aiLoading}
              className="w-full text-white font-semibold py-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 hover:-translate-y-px shadow-lg"
              style={{ background: '#E8521A', boxShadow: '0 8px 20px rgba(232,82,26,0.25)' }}
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving Product...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Save Product
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}

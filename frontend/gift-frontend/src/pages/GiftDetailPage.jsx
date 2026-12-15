// import { useLocation, useNavigate } from 'react-router-dom'

// function GiftDetailPage() {
//   const location = useLocation()
//   const navigate = useNavigate()

//   const gift = location.state?.gift

//   if (!gift) {
//     return (
//       <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
//         <div className="mx-auto max-w-3xl text-center">
//           <h1 className="text-3xl font-bold">Gift not found</h1>
//           <button
//             onClick={() => navigate('/find-a-gift')}
//             className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
//           >
//             Back to Search
//           </button>
//         </div>
//       </main>
//     )
//   }

//   return (
//     <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
//       <div className="mx-auto max-w-4xl">
//         <button
//           onClick={() => navigate(-1)}
//           className="mb-6 text-sm text-gray-600 hover:text-black"
//         >
//           ← Back
//         </button>

//         <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
//           <div className="grid grid-cols-1 md:grid-cols-2">
//             {/* Image */}
//             <div className="bg-gray-100">
//               {gift.imageUrl ? (
//                 <img
//                   src={`http://localhost:8081${gift.imageUrl}`}
//                   alt={gift.name}
//                   className="h-full w-full object-cover"
//                   onError={(e) => {
//                     e.target.src = 'https://via.placeholder.com/600x500?text=Gift'
//                   }}
//                 />
//               ) : (
//                 <div className="flex h-80 items-center justify-center text-gray-400">
//                   No Image
//                 </div>
//               )}
//             </div>

//             {/* Details */}
//             <div className="p-8">
//               <h1 className="text-3xl font-bold">{gift.name}</h1>

//               <p className="mt-4 text-2xl font-semibold text-[#c86f62]">
//                 ₹{gift.price}
//               </p>

//               <div className="mt-4 flex flex-wrap gap-2">
//                 {gift.categoryName && (
//                   <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
//                     {gift.categoryName}
//                   </span>
//                 )}
//                 {gift.occasion && (
//                   <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
//                     {gift.occasion}
//                   </span>
//                 )}
//                 {gift.gender && (
//                   <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
//                     {gift.gender}
//                   </span>
//                 )}
//                 <span className="rounded-full bg-black px-3 py-1 text-sm text-white">
//                   Score: {gift.score}
//                 </span>
//               </div>

//               <p className="mt-6 text-gray-700 leading-relaxed">
//                 {gift.description}
//               </p>

//               {gift.reason && (
//                 <p className="mt-4 text-sm text-gray-500">
//                   <strong>Why recommended:</strong> {gift.reason}
//                 </p>
//               )}

//               {(gift.minAge || gift.maxAge) && (
//                 <p className="mt-3 text-sm text-gray-500">
//                   Suitable age: {gift.minAge} - {gift.maxAge} years
//                 </p>
//               )}

//               <button
//                 className="mt-8 w-full rounded-full bg-black py-3 font-semibold text-white transition hover:scale-[1.02]"
//                 onClick={() => alert('Order feature will be added next')}
//               >
//                 Order This Gift
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   )
// }

// export default GiftDetailPage
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { createOrder } from '../api/order'
import { useAuth } from '../context/AuthContext'

function GiftDetailPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  const gift = location.state?.gift

  const [showOrderForm, setShowOrderForm] = useState(false)
  const [formData, setFormData] = useState({
    customerName: user?.name || '',
    phone: '',
    address: '',
    quantity: 1,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  if (!gift) {
    return (
      <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold">Gift not found</h1>
          <button
            onClick={() => navigate('/find-a-gift')}
            className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
          >
            Back to Search
          </button>
        </div>
      </main>
    )
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handlePlaceOrder(e) {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!formData.customerName || !formData.phone || !formData.address) {
      setError('Please fill all fields')
      return
    }

    if (!user) {
      setError('Please login first')
      navigate('/login')
      return
    }

    try {
      setLoading(true)

      await createOrder({
        giftId: gift.id,
        quantity: Number(formData.quantity),
        customerName: formData.customerName,
        phone: formData.phone,
        address: formData.address,
      })

      setSuccess(true)
      setShowOrderForm(false)
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to place order. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const fieldStyles =
    'mt-2 w-full rounded-lg border border-[#d99a8c] bg-white px-4 py-3 text-black shadow-sm outline-none transition focus:border-black'

  return (
    <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-sm text-gray-600 hover:text-black"
        >
          ← Back
        </button>

        {success && (
          <div className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-center text-green-700">
            Order placed successfully!
          </div>
        )}

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image */}
            <div className="bg-gray-100">
              {gift.imageUrl ? (
                <img
                  src={`http://localhost:8081${gift.imageUrl}`}
                  alt={gift.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x500?text=Gift'
                  }}
                />
              ) : (
                <div className="flex h-80 items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-8">
              <h1 className="text-3xl font-bold">{gift.name}</h1>

              <p className="mt-4 text-2xl font-semibold text-[#c86f62]">
                ₹{gift.price}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {gift.categoryName && (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                    {gift.categoryName}
                  </span>
                )}
                {gift.occasion && (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                    {gift.occasion}
                  </span>
                )}
                {gift.gender && (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                    {gift.gender}
                  </span>
                )}
                <span className="rounded-full bg-black px-3 py-1 text-sm text-white">
                  Score: {gift.score}
                </span>
              </div>

              <p className="mt-6 text-gray-700 leading-relaxed">
                {gift.description}
              </p>

              {gift.reason && (
                <p className="mt-4 text-sm text-gray-500">
                  <strong>Why recommended:</strong> {gift.reason}
                </p>
              )}

              {(gift.minAge || gift.maxAge) && (
                <p className="mt-3 text-sm text-gray-500">
                  Suitable age: {gift.minAge} - {gift.maxAge} years
                </p>
              )}

              {!showOrderForm ? (
                <button
                  className="mt-8 w-full rounded-full bg-black py-3 font-semibold text-white transition hover:scale-[1.02]"
                  onClick={() => setShowOrderForm(true)}
                >
                  Order This Gift
                </button>
              ) : (
                <form onSubmit={handlePlaceOrder} className="mt-8 space-y-4">
                  {error && (
                    <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block font-semibold">Your Name</label>
                    <input
                      type="text"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      className={fieldStyles}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold">Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit phone number"
                      className={fieldStyles}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold">Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                      className={fieldStyles}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold">Quantity</label>
                    <input
                      type="number"
                      name="quantity"
                      min="1"
                      value={formData.quantity}
                      onChange={handleChange}
                      className={fieldStyles}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-black py-3 font-semibold text-white transition hover:scale-[1.02] disabled:opacity-60"
                  >
                    {loading ? 'Placing Order...' : 'Confirm Order'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowOrderForm(false)}
                    className="w-full text-sm text-gray-500 hover:text-black"
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default GiftDetailPage
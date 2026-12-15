import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyOrders } from '../api/order'
import { useAuth } from '../context/AuthContext'

function MyOrdersPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    async function loadOrders() {
      try {
        setLoading(true)
        const response = await getMyOrders(user.id)
        setOrders(response.data || [])
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Failed to load orders. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [user, navigate])

  function getStatusColor(status) {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800'
      case 'CONFIRMED':
        return 'bg-blue-100 text-blue-800'
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-800'
      case 'DELIVERED':
        return 'bg-green-100 text-green-800'
      case 'CANCELLED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xl">Loading your orders...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold">My Orders</h1>
        <p className="mt-2 text-gray-600">
          Track the status of your gift orders
        </p>

        {error && (
          <div className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {orders.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-xl text-gray-600">You have no orders yet.</p>
            <button
              onClick={() => navigate('/find-a-gift')}
              className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
            >
              Find a Gift
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl bg-white p-6 shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">{order.giftName}</h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Order #{order.id}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-4 py-1 text-sm font-semibold ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-gray-500">Price</p>
                    <p className="font-semibold">₹{order.priceAtPurchase}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Quantity</p>
                    <p className="font-semibold">{order.quantity}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Ordered On</p>
                    <p className="font-semibold">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString()
                        : '-'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t pt-4 text-sm text-gray-600">
                  <p>
                    <strong>Deliver to:</strong> {order.customerName}
                  </p>
                  <p className="mt-1">{order.address}</p>
                  <p className="mt-1">Phone: {order.phone}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default MyOrdersPage
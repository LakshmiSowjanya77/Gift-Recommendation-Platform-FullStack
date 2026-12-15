import { useLocation, useNavigate } from 'react-router-dom'

function RecommendationsPage() {
  const location = useLocation()
  const navigate = useNavigate()

  const recommendations = location.state?.recommendations || []
  const formData = location.state?.formData

  if (!formData) {
    return (
      <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-3xl font-bold">No recommendations found</h1>
          <button
            onClick={() => navigate('/find-a-gift')}
            className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
          >
            Start Again
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Recommended Gifts</h1>
          <p className="mt-3 text-lg text-gray-600">
            Based on your preferences
          </p>
        </div>

        {recommendations.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-xl text-gray-600">
              No gifts matched your criteria.
            </p>
            <button
              onClick={() => navigate('/find-a-gift')}
              className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((gift) => (
              <div
    key={gift.id}
    onClick={() =>
      navigate('/gift-detail', {
        state: { gift },
      })
    }
    className="cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-lg hover:scale-[1.02]"
  >
                {gift.imageUrl ? (
                  <img
                    src={`http://localhost:8081${gift.imageUrl}`}
                    alt={gift.name}
                    className="h-48 w-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=Gift'
                    }}
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-gray-100 text-gray-400">
                    No Image
                  </div>
                )}

                <div className="p-5">
                  <h2 className="text-xl font-bold">{gift.name}</h2>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                    {gift.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-semibold text-[#c86f62]">
                      ₹{gift.price}
                    </span>
                    <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
                      Score: {gift.score}
                    </span>
                  </div>

                  {gift.reason && (
                    <p className="mt-3 text-xs text-gray-500">
                      {gift.reason}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <button
            onClick={() => navigate('/find-a-gift')}
            className="rounded-lg border border-black px-6 py-3 font-semibold transition hover:bg-black hover:text-white"
          >
            Start New Search
          </button>
        </div>
      </div>
    </main>
  )
}

export default RecommendationsPage
//  //import { useLocation, useNavigate } from 'react-router-dom'
// // import { useState } from 'react'

// // function CategoriesPage() {
// //   const location = useLocation()
// //   const navigate = useNavigate()

// //   const formData = location.state?.formData

// //   const categories = [
// //     'Technology',
// //     'Jewelry',
// //     'Gaming',
// //     'Chocolates',
// //     'Sweets',
// //     'Home & Decor',
// //   ]

// //   const [selectedCategories, setSelectedCategories] = useState([])

// //   function toggleCategory(category) {
// //     setSelectedCategories((current) =>
// //       current.includes(category)
// //         ? current.filter((item) => item !== category)
// //         : [...current, category]
// //     )
// //   }

// //   function handleFindGifts() {
// //     const finalData = {
// //       ...formData,
// //       categories: selectedCategories,
// //     }

// //     console.log(finalData)
// //   }

// //   if (!formData) {
// //     return (
// //       <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
// //         <div className="mx-auto max-w-5xl text-center">
// //           <h1 className="text-3xl font-bold">
// //             Please complete the gift questions first.
// //           </h1>

// //           <button
// //             onClick={() => navigate('/questions')}
// //             className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
// //           >
// //             Go to Questions
// //           </button>
// //         </div>
// //       </main>
// //     )
// //   }

// //   return (
// //     <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 ">
// //       <div className="mx-auto max-w-5xl">

// //         <h1 className="text-center text-4xl font-bold text-black">
// //           What kind of gift would they like?
// //         </h1>

// //         <p className="mt-3 text-center text-lg text-[#d99a8c]">
// //           Select one or more categories.
// //         </p>

// //         <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

// //           {categories.map((category) => {
// //             const isSelected = selectedCategories.includes(category)

// //             return (
// //               <button
// //                 key={category}
// //                 type="button"
// //                 onClick={() => toggleCategory(category)}
// //                 className={`flex h-48 flex-col items-center justify-center rounded-xl p-6 text-center  transition ${
// //                   isSelected
// //                     ? 'scale-105 bg-white border border-black text-black'
// //                     : 'bg-white text-black hover:scale-105'
// //                 }`}
// //               >
// //                 <div
// //                   className={`mb-4 flex h-20 w-20 items-center justify-center rounded-lg bg-gray-100 ${
// //                     isSelected ? 'bg-gray-100' : 'bg-gray-100'
// //                   }`}
// //                 >
// //                   Image
// //                 </div>

// //                 <h2 className="text-xl font-semibold text-[#d99a8c]">
// //                   {category}
// //                 </h2>
// //               </button>
// //             )
// //           })}

// //         </div>

// //         {selectedCategories.length > 0 && (
// //           <div className="mt-10 text-center">
// //             <button
// //               type="button"
// //               onClick={handleFindGifts}
// //               className="rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105"
// //             >
// //               Find Gifts
// //             </button>
// //           </div>
// //         )}

// //       </div>
// //     </main>
// //   )
// // }

// // export default CategoriesPageimport { useLocation, useNavigate } from 'react-router-dom'
// import { useLocation, useNavigate } from 'react-router-dom'
// import { useState } from 'react'
// import technologyImg from '../assets/technology.webp'
// import jewelryImg from '../assets/jewelry.webp'
// import chocolatesImg from '../assets/chocolates.avif'
// import sweetsImg from '../assets/sweets.jpeg'
// import homeDecorImg from '../assets/home-decor.jpg'

// function CategoriesPage() {
//   const location = useLocation()
//   const navigate = useNavigate()

//   const formData = location.state?.formData

//   const categories = [
//     { name: 'Technology', image: technologyImg, position: '50% 65%' },
//     { name: 'Jewelry', image: jewelryImg, position: 'center' },
//     { name: 'Chocolates', image: chocolatesImg, position: 'center' },
//     { name: 'Sweets', image: sweetsImg, position: 'center' },
//     { name: 'Home & Decor', image: homeDecorImg, position: 'center' },
//   ]

//   const [selectedCategories, setSelectedCategories] = useState([])

//   function toggleCategory(category) {
//     setSelectedCategories((current) =>
//       current.includes(category)
//         ? current.filter((item) => item !== category)
//         : [...current, category]
//     )
//   }

//   function handleFindGifts() {
//     const finalData = {
//       ...formData,
//       categories: selectedCategories,
//     }

//     console.log(finalData)
//   }

//   if (!formData) {
//     return (
//       <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
//         <div className="mx-auto max-w-5xl text-center">
//           <h1 className="text-3xl font-bold">
//             Please complete the gift questions first.
//           </h1>

//           <button
//             onClick={() => navigate('/find-a-gift')}
//             className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
//           >
//             Go to Questions
//           </button>
//         </div>
//       </main>
//     )
//   }

//   return (
//     <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 ">
//       <div className="mx-auto max-w-5xl">

//         <h1 className="text-center text-4xl font-bold text-black">
//           What kind of gift would they like?
//         </h1>

//         <p className="mt-3 text-center text-lg text-[#d99a8c]">
//           Select one or more categories.
//         </p>

//         <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

//           {categories.map((category) => {
//             const isSelected = selectedCategories.includes(category.name)

//             return (
//               <button
//                 key={category.name}
//                 type="button"
//                 onClick={() => toggleCategory(category.name)}
//                 className={`relative flex h-52 flex-col overflow-hidden rounded-2xl bg-white p-0 text-center shadow-sm transition duration-200 ${
//                   isSelected
//                     ? 'scale-105 border-2 border-[#d99a8c] shadow-md'
//                     : 'border-2 border-transparent hover:scale-105 hover:shadow-lg'
//                 }`}
//               >
//                 <img
//                   src={category.image}
//                   alt={category.name}
//                   className="h-36 w-full object-cover"
//                   style={{ objectPosition: category.position }}
//                 />

//                 <div className="flex flex-1 items-center justify-center">
//                   <h2 className="text-lg font-semibold text-black">
//                     {category.name}
//                   </h2>
//                 </div>
//               </button>
//             )
//           })}

//         </div>

//         {selectedCategories.length > 0 && (
//           <div className="mt-10 text-center">
//             <button
//               type="button"
//               onClick={handleFindGifts}
//               className="rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105"
//             >
//               Find Gifts
//             </button>
//           </div>
//         )}

//       </div>
//     </main>
//   )
// }

// export default CategoriesPage
import { useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getCategories } from '../api/gift'
import { getRecommendations } from '../api/recommendation'
import { useAuth } from '../context/AuthContext'

// Local images (keep your existing assets)
import jewelryImg from '../assets/jewelry.webp'
import techImg from '../assets/technology.webp'
import chocolatesImg from '../assets/chocolates.avif'
import sweetsImg from '../assets/sweets.jpeg'
import homeImg from '../assets/home-decor.jpg'
import giftImg from '../assets/gift2.png'

const categoryImages = {
  Technology: techImg,
  Jewelry: jewelryImg,
  Chocolates: chocolatesImg,
  Sweets: sweetsImg,
  'Home & Decor': homeImg,
}

function CategoriesPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  const formData = location.state?.formData

  const [categories, setCategories] = useState([])
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [finding, setFinding] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await getCategories()
        // response = { success, message, data: [...] }
        setCategories(response.data || [])
      } catch (err) {
        setError('Failed to load categories')
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  function toggleCategory(id) {
    setSelectedCategoryIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  async function handleFindGifts() {
    if (selectedCategoryIds.length === 0) {
      setError('Please select at least one category')
      return
    }

    if (!user) {
      setError('Please login first')
      navigate('/login')
      return
    }

    if (!formData) {
      setError('Please complete the gift questions first')
      navigate('/find-a-gift')
      return
    }

    try {
      setFinding(true)
      setError('')

      const requestBody = {
        occasion: formData.occasion,          // e.g. "BIRTHDAY"
        age: formData.age,
        gender: formData.gender,              // e.g. "FEMALE"
        budget: formData.budget,
        categoryIds: selectedCategoryIds,
      }

      const response = await getRecommendations(requestBody)

      // Go to results page with the recommendations
      navigate('/recommendations', {
        state: {
          recommendations: response.data || [],
          formData,
        },
      })
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to get recommendations. Please try again.'

      setError(message)
    } finally {
      setFinding(false)
    }
  }

  if (!formData) {
    return (
      <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-3xl font-bold">
            Please complete the gift questions first.
          </h1>
          <button
            onClick={() => navigate('/find-a-gift')}
            className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
          >
            Go to Questions
          </button>
        </div>
      </main>
    )
  }

  if (loading) {
    return (
      <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xl">Loading categories...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-4xl font-bold text-black">
          What kind of gift would they like?
        </h1>
        <p className="mt-3 text-center text-lg text-[#d99a8c]">
          Select one or more categories.
        </p>

        {error && (
          <div className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const isSelected = selectedCategoryIds.includes(category.id)
            const image = categoryImages[category.name] || giftImg

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => toggleCategory(category.id)}
                className={`relative flex h-52 flex-col overflow-hidden rounded-2xl bg-white p-0 text-center shadow-sm transition duration-200 ${
                  isSelected
                    ? 'scale-105 border-2 border-[#d99a8c] shadow-md'
                    : 'border-2 border-transparent hover:scale-105 hover:shadow-lg'
                }`}
              >
                <img
                  src={image}
                  alt={category.name}
                  className="h-36 w-full object-cover"
                />
                <div className="flex flex-1 items-center justify-center">
                  <h2 className="text-lg font-semibold text-black">
                    {category.name}
                  </h2>
                </div>
              </button>
            )
          })}
        </div>

        {selectedCategoryIds.length > 0 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={handleFindGifts}
              disabled={finding}
              className="rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105 disabled:opacity-60"
            >
              {finding ? 'Finding gifts...' : 'Find Gifts'}
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

export default CategoriesPage
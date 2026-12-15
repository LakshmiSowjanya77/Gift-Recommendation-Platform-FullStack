// // import { useNavigate } from 'react-router-dom'
// // import { useState } from 'react'

// // function GiftQuestionsPage() {
// //   const navigate = useNavigate()

// //   const [formData, setFormData] = useState({
// //     occasion: '',
// //     age: '',
// //     gender: '',
// //     budget: '',
// //   })

// //   function handleChange(e) {
// //     const { name, value } = e.target

// //     setFormData((current) => ({
// //       ...current,
// //       [name]: value,
// //     }))
// //   }

// //   function handleContinue(e) {
// //     e.preventDefault()

// //     const { occasion, age, gender, budget } = formData

// //     if (!occasion || !age || !gender || !budget) {
// //       alert('Please complete all the fields.')
// //       return
// //     }

// //     navigate('/categories', {
// //       state: {
// //         formData,
// //       },
// //     })
// //   }

// //   return (
// //     <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
// //       <div className="mx-auto max-w-2xl">

// //         <h1 className="text-4xl font-bold">
// //           Tell us about your gift
// //         </h1>

// //         <p className="mt-3 text-lg">
// //           Answer a few questions and we'll help you find the right gift.
// //         </p>

// //         <form
// //           onSubmit={handleContinue}
// //           className="mt-8 space-y-6"
// //         >

// //           {/* Occasion */}
// //           <div>
// //             <label className="block font-semibold">
// //               What is the occasion?
// //             </label>

// //             <select
// //               name="occasion"
// //               value={formData.occasion}
// //               onChange={handleChange}
// //               className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
// //             >
// //               <option value="">Select an occasion</option>
// //               <option value="birthday">Birthday</option>
// //               <option value="marriage">Marriage</option>
// //               <option value="diwali">Diwali</option>
// //             </select>
// //           </div>

// //           {/* Age */}
// //           <div>
// //             <label className="block font-semibold">
// //               What is their age?
// //             </label>

// //             <input
// //               type="number"
// //               name="age"
// //               value={formData.age}
// //               onChange={handleChange}
// //               placeholder="Enter age"
// //               className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
// //             />
// //           </div>

// //           {/* Gender */}
// //           <div>
// //             <label className="block font-semibold">
// //               Who are you buying for?
// //             </label>

// //             <select
// //               name="gender"
// //               value={formData.gender}
// //               onChange={handleChange}
// //               className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
// //             >
// //               <option value="">Select</option>
// //               <option value="male">Male</option>
// //               <option value="female">Female</option>
// //             </select>
// //           </div>

// //           {/* Budget */}
// //           <div>
// //             <label className="block font-semibold">
// //               What is your budget?
// //             </label>

// //             <select
// //               name="budget"
// //               value={formData.budget}
// //               onChange={handleChange}
// //               className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
// //             >
// //               <option value="">Select your budget</option>
// //               <option value="500">Under ₹500</option>
// //               <option value="1000">Under ₹1000</option>
// //               <option value="2000">Under ₹2000</option>
// //               <option value="5000">Under ₹5000</option>
// //               <option value="20000">Under ₹20000</option>
// //             </select>
// //           </div>

// //           {/* Continue */}
// //           <button
// //             type="submit"
// //             className="rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105"
// //           >
// //             Choose Categories
// //           </button>

// //         </form>
// //       </div>
// //     </main>
// //   )
// // }

// // export default GiftQuestionsPage
// import { useNavigate } from 'react-router-dom'
// import { useState } from 'react'
// import { ArrowRight } from 'lucide-react'

// function GiftQuestionsPage() {
//   const navigate = useNavigate()

//   const [formData, setFormData] = useState({
//     occasion: '',
//     age: '',
//     gender: '',
//     budget: '',
//   })

//   function handleChange(e) {
//     const { name, value } = e.target

//     setFormData((current) => ({
//       ...current,
//       [name]: value,
//     }))
//   }

//   function handleContinue(e) {
//     e.preventDefault()

//     const { occasion, age, gender, budget } = formData

//     if (!occasion || !age || !gender || !budget) {
//       alert('Please complete all the fields.')
//       return
//     }

//     navigate('/categories', {
//       state: {
//         formData,
//       },
//     })
//   }

//   // Shared classes for all inputs/selects so every field looks identical
//   // and only needs to be written once
//   const fieldStyles =
//     'mt-2 w-full rounded-lg border border-[#d99a8c] bg-white px-4 py-3 shadow-sm outline-none transition '

//   return (
//     <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
//       <div className="mx-auto max-w-2xl">

//         <h1 className="text-4xl font-bold">
//           Tell us about your gift
//         </h1>

//         <p className="mt-3 text-lg text-gray-600">
//           Answer a few questions and we'll help you find the right gift.
//         </p>

//         <form
//           onSubmit={handleContinue}
//           className="mt-10 space-y-8"
//         >

//           {/* Occasion */}
//           <div>
//             <label className="block font-semibold">
//               What is the occasion?
//             </label>

//             <select
//               name="occasion"
//               value={formData.occasion}
//               onChange={handleChange}
//               className={fieldStyles}
//             >
//               <option value="">Select an occasion</option>
//               <option value="birthday">Birthday</option>
//               <option value="marriage">Marriage</option>
//               <option value="diwali">Diwali</option>
//             </select>
//           </div>

//           {/* Age */}
//           <div>
//             <label className="block font-semibold">
//               What is their age?
//             </label>

//             <input
//               type="number"
//               name="age"
//               value={formData.age}
//               onChange={handleChange}
//               placeholder="Enter age"
//               className={fieldStyles}
//             />
//           </div>

//           {/* Gender */}
//           <div>
//             <label className="block font-semibold">
//               Who are you buying for?
//             </label>

//             <select
//               name="gender"
//               value={formData.gender}
//               onChange={handleChange}
//               className={fieldStyles}
//             >
//               <option value="">Select</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//             </select>
//           </div>

//           {/* Budget */}
//           <div>
//             <label className="block font-semibold">
//               What is your budget?
//             </label>

//             <select
//               name="budget"
//               value={formData.budget}
//               onChange={handleChange}
//               className={fieldStyles}
//             >
//               <option value="">Select your budget</option>
//               <option value="500">Under ₹500</option>
//               <option value="1000">Under ₹1000</option>
//               <option value="2000">Under ₹2000</option>
//               <option value="5000">Under ₹5000</option>
//               <option value="20000">Under ₹20000</option>
//             </select>
//           </div>

//           {/* Continue */}
//           <button
//             type="submit"
//             className="mt-2 flex items-center gap-2 self-start rounded-full bg-black px-6 py-3 font-semibold text-white shadow-lg ring-1 ring-black/10 transition hover:scale-105"
//           >
//             Choose Categories
//             <ArrowRight size={18} />
//           </button>

//         </form>
//       </div>
//     </main>
//   )
// }

// export default GiftQuestionsPage
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function GiftQuestionsPage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const [formData, setFormData] = useState({
    occasion: '',
    age: '',
    gender: '',
    budget: '',
  })

  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleContinue(e) {
    e.preventDefault()
    setError('')

    const { occasion, age, gender, budget } = formData

    if (!occasion || !age || !gender || !budget) {
      setError('Please complete all the fields.')
      return
    }

    // User must be logged in to get recommendations
    if (!user) {
      setError('Please login first to get recommendations.')
      return
    }

    navigate('/categories', {
      state: {
        formData: {
          occasion: occasion.toUpperCase(),   // BIRTHDAY, MARRIAGE, etc.
          age: Number(age),
          gender: gender.toUpperCase(),       // MALE, FEMALE
          budget: Number(budget),
        },
      },
    })
  }

  const fieldStyles =
    'mt-2 w-full rounded-lg border border-[#d99a8c] bg-white px-4 py-3 text-black shadow-sm outline-none transition focus:border-black'

  return (
    <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold">Tell us about your gift</h1>
        <p className="mt-3 text-lg text-gray-600">
          Answer a few questions and we'll help you find the right gift.
        </p>

        <form onSubmit={handleContinue} className="mt-8 space-y-6">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Occasion */}
          <div>
            <label className="block font-semibold">What is the occasion?</label>
            <select
              name="occasion"
              value={formData.occasion}
              onChange={handleChange}
              className={fieldStyles}
            >
              <option value="">Select an occasion</option>
              <option value="birthday">Birthday</option>
              <option value="marriage">Marriage</option>
              <option value="diwali">Diwali</option>
            </select>
          </div>

          {/* Age */}
          <div>
            <label className="block font-semibold">What is their age?</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter age"
              className={fieldStyles}
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block font-semibold">Who are you buying for?</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={fieldStyles}
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          {/* Budget */}
          <div>
            <label className="block font-semibold">What is your budget?</label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className={fieldStyles}
            >
              <option value="">Select your budget</option>
              <option value="500">Under ₹500</option>
              <option value="1000">Under ₹1000</option>
              <option value="2000">Under ₹2000</option>
              <option value="5000">Under ₹5000</option>
              <option value="20000">Under ₹20000</option>
            </select>
          </div>

          <button
            type="submit"
            className="mt-2 flex items-center gap-2 self-start rounded-full bg-black px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
          >
            Choose Categories
            <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </main>
  )
}

export default GiftQuestionsPage
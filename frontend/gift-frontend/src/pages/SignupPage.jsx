// import { Link, useNavigate } from 'react-router-dom'
// import { useState } from 'react'
// import { ArrowRight } from 'lucide-react'

// function SignupPage() {
//   const navigate = useNavigate()

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//   })

//   function handleChange(e) {
//     const { name, value } = e.target

//     setFormData((current) => ({
//       ...current,
//       [name]: value,
//     }))
//   }

//   function handleSubmit(e) {
//     e.preventDefault()

//     const {
//       name,
//       email,
//       password,
//       confirmPassword,
//     } = formData

//     if (!name || !email || !password || !confirmPassword) {
//       alert('Please complete all the fields.')
//       return
//     }

//     if (password !== confirmPassword) {
//       alert('Passwords do not match.')
//       return
//     }

//     // Backend registration will be connected here later.
//     console.log('Signup data:', formData)

//     navigate('/login')
//   }

//   const fieldStyles =
//     'mt-2 w-full rounded-lg border border-[#d99a8c] bg-white px-4 py-3 text-black shadow-sm outline-none transition focus:border-black'

//   return (
//     <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
//       <div className="mx-auto max-w-md">

//         <div className="text-center">
//           <h1 className="text-4xl font-bold">
//             Create your account
//           </h1>

//           <p className="mt-3 text-gray-600">
//             Join Giftly and start finding thoughtful gifts.
//           </p>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="mt-10 rounded-2xl bg-white p-8 shadow-lg"
//         >

//           <div>
//             <label className="block font-semibold">
//               Name
//             </label>

//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               placeholder="Enter your name"
//               className={fieldStyles}
//             />
//           </div>

//           <div className="mt-6">
//             <label className="block font-semibold">
//               Email
//             </label>

//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter your email"
//               className={fieldStyles}
//             />
//           </div>

//           <div className="mt-6">
//             <label className="block font-semibold">
//               Password
//             </label>

//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Create a password"
//               className={fieldStyles}
//             />
//           </div>

//           <div className="mt-6">
//             <label className="block font-semibold">
//               Confirm Password
//             </label>

//             <input
//               type="password"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               placeholder="Confirm your password"
//               className={fieldStyles}
//             />
//           </div>

//           <button
//             type="submit"
//             className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
//           >
//             Create Account
//             <ArrowRight size={18} />
//           </button>

//           <p className="mt-6 text-center text-sm text-gray-600">
//             Already have an account?{' '}
//             <Link
//               to="/login"
//               className="font-semibold text-[#c86f62] hover:underline"
//             >
//               Login
//             </Link>
//           </p>

//         </form>

//       </div>
//     </main>
//   )
// }

// export default SignupPage
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { signup } from '../api/auth'
import { useAuth } from '../context/AuthContext'

function SignupPage() {
  const navigate = useNavigate()
  const { loginUser } = useAuth()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill all the fields.')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)

      const data = await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })

      // Automatically log the user in after signup
      loginUser(data)

      navigate('/')
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Something went wrong. Please try again.'

      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const fieldStyles =
    'mt-2 w-full rounded-lg border border-[#d99a8c] bg-white px-4 py-3 text-black shadow-sm outline-none transition focus:border-black'

  return (
    <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Create Account</h1>
          <p className="mt-3 text-gray-600">
            Join Giftly and start finding perfect gifts.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl bg-white p-8 shadow-lg"
        >
          {error && (
            <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div>
            <label className="block font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={fieldStyles}
            />
          </div>

          <div className="mt-6">
            <label className="block font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={fieldStyles}
            />
          </div>

          <div className="mt-6">
            <label className="block font-semibold">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password (min 8 characters)"
              className={fieldStyles}
            />
          </div>

          <div className="mt-6">
            <label className="block font-semibold">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className={fieldStyles}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <ArrowRight size={18} />}
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#c86f62] hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </main>
  )
}

export default SignupPage
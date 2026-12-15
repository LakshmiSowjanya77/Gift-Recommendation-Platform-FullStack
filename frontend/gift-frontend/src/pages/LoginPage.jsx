// import { Link, useNavigate } from 'react-router-dom'
// import { useState } from 'react'
// import { ArrowRight } from 'lucide-react'

// function LoginPage() {
//   const navigate = useNavigate()

//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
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

//     if (!formData.email || !formData.password) {
//       alert('Please enter your email and password.')
//       return
//     }

//     // Backend authentication will be connected here later.
//     console.log('Login data:', formData)

//     navigate('/find-a-gift')
//   }

//   const fieldStyles =
//     'mt-2 w-full rounded-lg border border-[#d99a8c] bg-white px-4 py-3 text-black shadow-sm outline-none transition focus:border-black'

//   return (
//     <main className="min-h-[80vh] bg-[#FFF8F5] px-6 py-12 text-black">
//       <div className="mx-auto max-w-md">

//         <div className="text-center">
//           <h1 className="text-4xl font-bold">
//             Welcome back
//           </h1>

//           <p className="mt-3 text-gray-600">
//             Sign in to continue finding the perfect gift.
//           </p>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="mt-10 rounded-2xl bg-white p-8 shadow-lg"
//         >

//           <div>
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
//               placeholder="Enter your password"
//               className={fieldStyles}
//             />
//           </div>

//           <button
//             type="submit"
//             className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
//           >
//             Login
//             <ArrowRight size={18} />
//           </button>

//           <p className="mt-6 text-center text-sm text-gray-600">
//             Don't have an account?{' '}
//             <Link
//               to="/signup"
//               className="font-semibold text-[#c86f62] hover:underline"
//             >
//               Sign Up
//             </Link>
//           </p>

//         </form>

//       </div>
//     </main>
//   )
// }

// export default LoginPage
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { login } from '../api/auth'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
  const navigate = useNavigate()
  const { loginUser } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

    if (!formData.email || !formData.password) {
      setError('Please enter your email and password.')
      return
    }

    try {
      setLoading(true)

      const data = await login({
        email: formData.email,
        password: formData.password,
      })

      // Save token + user info
      loginUser(data)

      // Go to Find a Gift page
      navigate('/')
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Invalid email or password'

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
          <h1 className="text-4xl font-bold">Welcome back</h1>
          <p className="mt-3 text-gray-600">
            Sign in to continue finding the perfect gift.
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
              placeholder="Enter your password"
              className={fieldStyles}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
            {!loading && <ArrowRight size={18} />}
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="font-semibold text-[#c86f62] hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </main>
  )
}

export default LoginPage
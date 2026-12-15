// // import { Link } from 'react-router-dom'
// // function Navbar() {
// //     return (
// //         <nav className="flex w-full items-center justify-between bg-black text-white px-4 py-3 ">
// //             <h1 className="text-4xl text-[#d99a8c]">Giftly</h1>
// //             <div className="flex gap-10">
// //             <Link className="transition-colors hover:text-[#d99a8c] " to="/">Home</Link>
// //             <Link className="hover:text-[#d99a8c]" to="/categories">Categories</Link>
// //              <Link className="transition-colors hover:text-[#d99a8c]" to="/about-us">
// //           About Us
// //         </Link>
// //     </div>
// //      <div className="flex gap-4">
// //     <Link className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]" to="/login" >
// //           Login
// //         </Link>
// //         <Link 
// //           className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]" 
// //           to="/signup"
// //         >
// //           Sign Up
// //         </Link>
// //       </div>
// //         </nav>
// //         )
// //     }
// //     export default Navbar
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../../context/AuthContext'

// function Navbar() {
//   const { user, logout } = useAuth()
//   const navigate = useNavigate()

//   function handleLogout() {
//     logout()
//     navigate('/')
//   }

//   return (
//     <nav className="flex w-full items-center justify-between bg-black text-white px-4 py-3">
//       <Link to="/">
//         <h1 className="text-4xl text-[#d99a8c]">Giftly</h1>
//       </Link>

//       <div className="flex gap-10">
//         <Link className="transition-colors hover:text-[#d99a8c]" to="/">
//           Home
//         </Link>
//         <Link className="hover:text-[#d99a8c]" to="/categories">
//           Categories
//         </Link>
//         <Link className="transition-colors hover:text-[#d99a8c]" to="/find-a-gift">
//           Find a Gift
//         </Link>
//       </div>

//       <div className="flex items-center gap-4">
//         {user ? (
//           <>
//             <span className="text-sm text-[#d99a8c]">
//               Hi, {user.name}
//             </span>
//             <button
//               onClick={handleLogout}
//               className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]"
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link
//               className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]"
//               to="/login"
//             >
//               Login
//             </Link>
//             <Link
//               className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]"
//               to="/signup"
//             >
//               Sign Up
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   )
// }

// export default Navbar
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className="flex w-full items-center justify-between bg-black text-white px-4 py-3">
      <Link to="/">
        <h1 className="text-4xl text-[#d99a8c]">Giftly</h1>
      </Link>

      <div className="flex gap-10">
        <Link className="transition-colors hover:text-[#d99a8c]" to="/">
          Home
        </Link>
        <Link className="hover:text-[#d99a8c]" to="/categories">
          Categories
        </Link>
        <Link className="transition-colors hover:text-[#d99a8c]" to="/find-a-gift">
          Find a Gift
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link
              className="transition-colors hover:text-[#d99a8c]"
              to="/my-orders"
            >
              My Orders
            </Link>

            <span className="text-sm text-[#d99a8c]">
              Hi, {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]"
              to="/login"
            >
              Login
            </Link>
            <Link
              className="rounded-md border border-transparent bg-black px-5 py-2 text-white transition-all duration-300 hover:border-[#d99a8c] hover:text-[#d99a8c]"
              to="/signup"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CategoriesPage from './pages/CategoriesPage'
import Navbar from './components/layout/Navbar'
import GiftQuestionsPage from './pages/GiftQuestionsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import RecommendationsPage from './pages/RecommendationsPage'   // ← add this
import GiftDetailPage from './pages/GiftDetailPage'   // ← add this import
import MyOrdersPage from './pages/MyOrdersPage'
function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/find-a-gift" element={<GiftQuestionsPage />}
         />
         <Route path="/my-orders" element={<MyOrdersPage />} />
         <Route path="/gift-detail" element={<GiftDetailPage />} />
         <Route path="/recommendations" element={<RecommendationsPage />} />  {/* ← add this */}
         <Route path="/login" element={<LoginPage />} />
<Route path="/signup" element={<SignupPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
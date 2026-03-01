import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"
import HotelListingPage from "./pages/HotelListingPage"
import HotelDetailPage from "./pages/HotelDetailPage"
import BookingPage from "./pages/BookingPage"
import UserDashboard from "./pages/UserDashboard"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import ProtectedRoute from "./components/ProtectedRoute"
import BenefitsPage from "./pages/BenefitsPage"

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hotels" element={<HotelListingPage />} />
          <Route path="/hotels/:id" element={<HotelDetailPage />} />
          <Route
            path="/booking/:hotelId/:roomId"
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/benefits" element={<BenefitsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useBooking } from "../context/BookingContext"
import BookingCard from "../components/BookingCard"
import { Calendar, Clock, User, CreditCard, Settings, LogOut } from "lucide-react"

const UserDashboard = () => {
  const { user, logout } = useAuth()
  const { bookings, getUserBookings } = useBooking()
  const [userBookings, setUserBookings] = useState([])
  const [activeTab, setActiveTab] = useState("upcoming")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      // Get user bookings
      const allUserBookings = getUserBookings(user.id)
      setUserBookings(allUserBookings)
      setLoading(false)
    }
  }, [user, bookings, getUserBookings])

  // Filter bookings based on active tab
  const filteredBookings = userBookings.filter((booking) => {
    const checkOutDate = new Date(booking.checkOut)
    const today = new Date()

    if (activeTab === "upcoming") {
      return checkOutDate >= today
    } else {
      return checkOutDate < today
    }
  })

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-8">My Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h2 className="font-bold">{user?.name}</h2>
                    <p className="text-sm text-gray-600">{user?.email}</p>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <nav className="space-y-1">
                  <button
                    className={`w-full flex items-center px-3 py-2 rounded-md text-sm ${
                      activeTab === "upcoming"
                        ? "bg-teal-50 text-teal-600 font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    onClick={() => setActiveTab("upcoming")}
                  >
                    <Calendar className="h-5 w-5 mr-3" />
                    Upcoming Bookings
                  </button>

                  <button
                    className={`w-full flex items-center px-3 py-2 rounded-md text-sm ${
                      activeTab === "past" ? "bg-teal-50 text-teal-600 font-medium" : "text-gray-700 hover:bg-gray-50"
                    }`}
                    onClick={() => setActiveTab("past")}
                  >
                    <Clock className="h-5 w-5 mr-3" />
                    Past Bookings
                  </button>

                  <Link
                    to="/profile"
                    className="w-full flex items-center px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <User className="h-5 w-5 mr-3" />
                    Profile
                  </Link>

                  <Link
                    to="/payment-methods"
                    className="w-full flex items-center px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <CreditCard className="h-5 w-5 mr-3" />
                    Payment Methods
                  </Link>

                  <Link
                    to="/settings"
                    className="w-full flex items-center px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Settings className="h-5 w-5 mr-3" />
                    Settings
                  </Link>

                  <button
                    onClick={logout}
                    className="w-full flex items-center px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-5 w-5 mr-3" />
                    Logout
                  </button>
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold">
                  {activeTab === "upcoming" ? "Upcoming Bookings" : "Past Bookings"}
                </h2>
              </div>

              <div className="p-6">
                {loading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
                  </div>
                ) : filteredBookings.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 text-gray-500 rounded-full mb-4">
                      <Calendar className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">No bookings found</h3>
                    <p className="text-gray-500 mb-6">
                      {activeTab === "upcoming"
                        ? "You don't have any upcoming bookings."
                        : "You don't have any past bookings."}
                    </p>
                    <Link to="/hotels" className="btn-primary">
                      Browse Hotels
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {filteredBookings.map((booking) => (
                      <BookingCard key={booking.id} booking={booking} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard

"use client"

import { useState } from "react"
import { useBooking } from "../context/BookingContext"
import { Calendar, MapPin, CreditCard, Check, X } from "lucide-react"

const BookingCard = ({ booking }) => {
  const { cancelBooking } = useBooking()
  const [showConfirmation, setShowConfirmation] = useState(false)

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const handleCancel = () => {
    cancelBooking(booking.id)
    setShowConfirmation(false)
  }

  const isPast = new Date(booking.checkOut) < new Date()

  return (
    <div className="card border border-gray-200">
      <div className="md:flex">
        <div className="md:w-1/4 h-40 md:h-auto">
          <img
            src={booking.hotel.image || "/placeholder.svg"}
            alt={booking.hotel.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 md:p-6 md:w-3/4">
          <div className="flex flex-col h-full">
            <div>
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-gray-800">{booking.hotel.name}</h3>
                <div
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    isPast ? "bg-gray-100 text-gray-600" : "bg-green-100 text-green-600"
                  }`}
                >
                  {isPast ? "Completed" : "Upcoming"}
                </div>
              </div>

              <div className="flex items-center mt-1 text-gray-600">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">{booking.hotel.location}</span>
              </div>

              <div className="mt-3 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Room:</span> {booking.room.name}
                </p>
                <div className="flex items-center mt-1">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>
                    {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                  </span>
                </div>
                <div className="flex items-center mt-1">
                  <CreditCard className="h-4 w-4 mr-1" />
                  <span>
                    Total: <span className="font-medium">${booking.totalPrice}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
              <div className="text-sm text-gray-600">Booking ID: {booking.id.substring(0, 8)}</div>

              {!isPast && !showConfirmation && (
                <button onClick={() => setShowConfirmation(true)} className="btn-secondary text-sm py-1">
                  Cancel Booking
                </button>
              )}

              {showConfirmation && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Confirm cancellation?</span>
                  <button onClick={handleCancel} className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200">
                    <Check className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="p-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingCard

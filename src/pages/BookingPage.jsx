"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useBooking } from "../context/BookingContext"
import { Calendar, Users, CreditCard, Check } from "lucide-react"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import { hotelsData } from "../data/hotels"
import { roomsData } from "../data/rooms"

const BookingPage = () => {
  const { hotelId, roomId } = useParams()
  const { user } = useAuth()
  const { createBooking } = useBooking()
  const navigate = useNavigate()

  const [hotel, setHotel] = useState(null)
  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)
  const [checkIn, setCheckIn] = useState(new Date())
  const [checkOut, setCheckOut] = useState(new Date(new Date().setDate(new Date().getDate() + 1)))
  const [guests, setGuests] = useState(1)
  const [totalPrice, setTotalPrice] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  useEffect(() => {
    // Fetch hotel and room data
    const selectedHotel = hotelsData.find((h) => h.id === hotelId)
    const selectedRoom = roomsData.find((r) => r.id === roomId && r.hotelId === hotelId)

    setHotel(selectedHotel || null)
    setRoom(selectedRoom || null)
    setLoading(false)

    // Set default guests based on room capacity
    if (selectedRoom) {
      setGuests(Math.min(selectedRoom.capacity, guests))
    }
  }, [hotelId, roomId, guests])

  useEffect(() => {
    if (room && checkIn && checkOut) {
      // Calculate number of nights
      const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)))

      // Calculate total price
      const roomPrice = room.price * nights
      const taxAndFees = roomPrice * 0.15 // 15% tax and fees

      setTotalPrice(roomPrice + taxAndFees)
    }
  }, [room, checkIn, checkOut])

  const validateForm = () => {
    const errors = {}

    if (!checkIn) errors.checkIn = "Check-in date is required"
    if (!checkOut) errors.checkOut = "Check-out date is required"
    if (checkIn && checkOut && checkIn >= checkOut) errors.dates = "Check-out date must be after check-in date"
    if (guests < 1) errors.guests = "At least 1 guest is required"
    if (room && guests > room.capacity) errors.guests = `Maximum ${room.capacity} guests allowed for this room`

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Create booking object
    const bookingData = {
      userId: user.id,
      hotelId,
      roomId,
      hotel: {
        id: hotel.id,
        name: hotel.name,
        location: hotel.location,
        image: hotel.image,
      },
      room: {
        id: room.id,
        name: room.name,
        price: room.price,
      },
      checkIn: checkIn.toISOString(),
      checkOut: checkOut.toISOString(),
      guests,
      totalPrice,
      paymentMethod,
      status: "confirmed",
    }

    // Simulate API call
    setTimeout(() => {
      createBooking(bookingData)
      setBookingSuccess(true)
      setIsSubmitting(false)

      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate("/dashboard")
      }, 2000)
    }, 1500)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
      </div>
    )
  }

  if (!hotel || !room) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Room Not Found</h2>
        <p className="mb-6">The room you're trying to book doesn't exist or has been removed.</p>
        <button onClick={() => navigate(-1)} className="btn-primary">
          Go Back
        </button>
      </div>
    )
  }

  if (bookingSuccess) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-6">
            <Check className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-6">
            Your booking at {hotel.name} has been confirmed. You will be redirected to your dashboard.
          </p>
          <button onClick={() => navigate("/dashboard")} className="btn-primary">
            View My Bookings
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Complete Your Booking</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Booking Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-4">Booking Details</h2>

                  <form onSubmit={handleSubmit}>
                    {/* Hotel and Room Info */}
                    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                      <h3 className="font-medium mb-2">{hotel.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{hotel.location}</p>
                      <p className="font-medium">{room.name}</p>
                    </div>

                    {/* Dates */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Dates</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Check-in</label>
                          <div className="relative">
                            <DatePicker
                              selected={checkIn}
                              onChange={(date) => setCheckIn(date)}
                              selectsStart
                              startDate={checkIn}
                              endDate={checkOut}
                              minDate={new Date()}
                              className="input-field pl-10 w-full"
                            />
                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Check-out</label>
                          <div className="relative">
                            <DatePicker
                              selected={checkOut}
                              onChange={(date) => setCheckOut(date)}
                              selectsEnd
                              startDate={checkIn}
                              endDate={checkOut}
                              minDate={new Date(checkIn.getTime() + 86400000)} // +1 day
                              className="input-field pl-10 w-full"
                            />
                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          </div>
                        </div>
                      </div>
                      {formErrors.dates && <p className="text-red-500 text-sm mt-1">{formErrors.dates}</p>}
                    </div>

                    {/* Guests */}
                    <div className="mb-6">
                      <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-2">
                        Number of Guests
                      </label>
                      <div className="relative">
                        <select
                          id="guests"
                          className="input-field pl-10 appearance-none"
                          value={guests}
                          onChange={(e) => setGuests(Number.parseInt(e.target.value))}
                        >
                          {Array.from({ length: room.capacity }, (_, i) => i + 1).map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      </div>
                      {formErrors.guests && <p className="text-red-500 text-sm mt-1">{formErrors.guests}</p>}
                    </div>

                    {/* Payment Method */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                      <div className="space-y-2">
                        <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                          <input
                            type="radio"
                            name="payment"
                            value="credit-card"
                            checked={paymentMethod === "credit-card"}
                            onChange={() => setPaymentMethod("credit-card")}
                            className="h-4 w-4 text-teal-600 focus:ring-teal-500"
                          />
                          <span className="ml-2">Credit Card</span>
                        </label>

                        <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                          <input
                            type="radio"
                            name="payment"
                            value="paypal"
                            checked={paymentMethod === "paypal"}
                            onChange={() => setPaymentMethod("paypal")}
                            className="h-4 w-4 text-teal-600 focus:ring-teal-500"
                          />
                          <span className="ml-2">PayPal</span>
                        </label>
                      </div>
                    </div>

                    {/* Credit Card Details (simplified) */}
                    {paymentMethod === "credit-card" && (
                      <div className="mb-6 p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center mb-4">
                          <CreditCard className="h-5 w-5 text-gray-400 mr-2" />
                          <h3 className="font-medium">Payment Details</h3>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label htmlFor="card-number" className="block text-sm text-gray-600 mb-1">
                              Card Number
                            </label>
                            <input
                              type="text"
                              id="card-number"
                              placeholder="1234 5678 9012 3456"
                              className="input-field"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="expiry" className="block text-sm text-gray-600 mb-1">
                                Expiry Date
                              </label>
                              <input type="text" id="expiry" placeholder="MM/YY" className="input-field" />
                            </div>

                            <div>
                              <label htmlFor="cvv" className="block text-sm text-gray-600 mb-1">
                                CVV
                              </label>
                              <input type="text" id="cvv" placeholder="123" className="input-field" />
                            </div>
                          </div>

                          <div>
                            <label htmlFor="name" className="block text-sm text-gray-600 mb-1">
                              Name on Card
                            </label>
                            <input type="text" id="name" placeholder="John Doe" className="input-field" />
                          </div>
                        </div>

                        <p className="text-xs text-gray-500 mt-4">
                          This is a demo application. No actual payment will be processed.
                        </p>
                      </div>
                    )}

                    <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <span className="animate-spin h-5 w-5 mr-2 border-t-2 border-b-2 border-white rounded-full"></span>
                          Processing...
                        </span>
                      ) : (
                        "Complete Booking"
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Booking Summary */}
            <div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-24">
                <div className="p-6">
                  <h2 className="text-lg font-bold mb-4">Booking Summary</h2>

                  <div className="mb-4">
                    <img
                      src={room.image || "/placeholder.svg"}
                      alt={room.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-medium">{room.name}</h3>
                    <p className="text-sm text-gray-600">{hotel.name}</p>
                  </div>

                  <div className="space-y-3 text-sm border-t border-b border-gray-200 py-4 my-4">
                    <div className="flex justify-between">
                      <span>Check-in</span>
                      <span className="font-medium">
                        {checkIn.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Check-out</span>
                      <span className="font-medium">
                        {checkOut.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Guests</span>
                      <span className="font-medium">{guests}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span>Room rate</span>
                      <span>${room.price} / night</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))} nights</span>
                      <span>${room.price * Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes & fees (15%)</span>
                      <span>
                        $
                        {(totalPrice - room.price * Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-4">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingPage

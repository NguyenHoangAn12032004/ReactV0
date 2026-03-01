"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { v4 as uuidv4 } from "uuid"

// Create context
const BookingContext = createContext()

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([])

  // Load bookings from localStorage on mount
  useEffect(() => {
    const storedBookings = localStorage.getItem("bookings")
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings))
    }
  }, [])

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings))
  }, [bookings])

  // Create a new booking
  const createBooking = (bookingData) => {
    const newBooking = {
      id: uuidv4(),
      ...bookingData,
      createdAt: new Date().toISOString(),
    }

    setBookings((prevBookings) => [...prevBookings, newBooking])
    return newBooking
  }

  // Cancel a booking
  const cancelBooking = (bookingId) => {
    setBookings((prevBookings) => prevBookings.filter((booking) => booking.id !== bookingId))
  }

  // Get all bookings for a user
  const getUserBookings = (userId) => {
    return bookings.filter((booking) => booking.userId === userId)
  }

  // Context value
  const value = {
    bookings,
    createBooking,
    cancelBooking,
    getUserBookings,
  }

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

// Custom hook to use booking context
export const useBooking = () => {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider")
  }
  return context
}

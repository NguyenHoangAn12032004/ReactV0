"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import SearchBar from "../components/SearchBar"
import HotelCard from "../components/HotelCard"
import HotelFilter from "../components/HotelFilter"
import { hotelsData } from "../data/hotels"

const HotelListingPage = () => {
  const [searchParams] = useSearchParams()
  const [hotels, setHotels] = useState([])
  const [filteredHotels, setFilteredHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    priceRange: [0, 1000],
    rating: 0,
    amenities: [],
  })

  // Get search parameters
  const location = searchParams.get("location") || ""
  const checkIn = searchParams.get("checkIn") || ""
  const checkOut = searchParams.get("checkOut") || ""
  const guests = Number.parseInt(searchParams.get("guests") || "1")

  useEffect(() => {
    // Simulate API call to fetch hotels
    setTimeout(() => {
      setHotels(hotelsData)
      setLoading(false)
    }, 500)
  }, [])

  useEffect(() => {
    if (hotels.length === 0) return

    // Apply filters
    let results = [...hotels]

    // Filter by location if provided
    if (location) {
      results = results.filter((hotel) => hotel.location.toLowerCase().includes(location.toLowerCase()))
    }

    // Filter by price range
    results = results.filter((hotel) => hotel.price >= filters.priceRange[0] && hotel.price <= filters.priceRange[1])

    // Filter by rating
    if (filters.rating > 0) {
      results = results.filter((hotel) => hotel.rating >= filters.rating)
    }

    // Filter by amenities
    if (filters.amenities.length > 0) {
      results = results.filter((hotel) => filters.amenities.every((amenity) => hotel.amenities.includes(amenity)))
    }

    // Update filtered hotels
    setFilteredHotels(results)
  }, [hotels, location, filters])

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Search Results */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters */}
          <div className="md:w-1/4">
            <HotelFilter onFilterChange={handleFilterChange} />
          </div>

          {/* Hotel Listings */}
          <div className="md:w-3/4">
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">
                  {loading ? "Searching..." : `${filteredHotels.length} Hotels Found`}
                </h2>

                {location && (
                  <div className="text-sm text-gray-600">
                    Results for: <span className="font-medium">{location}</span>
                  </div>
                )}
              </div>

              {checkIn && checkOut && (
                <div className="mt-2 text-sm text-gray-600">
                  {checkIn} to {checkOut} · {guests} {guests === 1 ? "guest" : "guests"}
                </div>
              )}
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
              </div>
            ) : filteredHotels.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <h3 className="text-xl font-bold mb-2">No Hotels Found</h3>
                <p className="text-gray-600 mb-4">We couldn't find any hotels matching your search criteria.</p>
                <p className="text-gray-600">Try adjusting your filters or search for a different location.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelListingPage

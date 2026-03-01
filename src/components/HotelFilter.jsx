"use client"

import { useState, useEffect } from "react"
import { Sliders, ChevronDown, ChevronUp } from "lucide-react"

const HotelFilter = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState({
    priceRange: [0, 1000],
    rating: 0,
    amenities: [],
  })

  const amenitiesList = [
    "Free WiFi",
    "Swimming Pool",
    "Spa",
    "Fitness Center",
    "Restaurant",
    "Room Service",
    "Free Parking",
    "Airport Shuttle",
  ]

  useEffect(() => {
    onFilterChange(filters)
  }, [filters, onFilterChange])

  const handlePriceChange = (e, index) => {
    const newValue = Number.parseInt(e.target.value)
    setFilters((prev) => ({
      ...prev,
      priceRange: index === 0 ? [newValue, prev.priceRange[1]] : [prev.priceRange[0], newValue],
    }))
  }

  const handleRatingChange = (rating) => {
    setFilters((prev) => ({
      ...prev,
      rating,
    }))
  }

  const handleAmenityChange = (amenity) => {
    setFilters((prev) => {
      const amenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity]

      return {
        ...prev,
        amenities,
      }
    })
  }

  const resetFilters = () => {
    setFilters({
      priceRange: [0, 1000],
      rating: 0,
      amenities: [],
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 flex justify-between items-center cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex items-center">
          <Sliders className="h-5 w-5 mr-2 text-teal-600" />
          <h3 className="font-medium">Filters</h3>
        </div>
        {isOpen ? <ChevronUp className="h-5 w-5 text-gray-500" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
      </div>

      {isOpen && (
        <div className="p-4 border-t border-gray-200">
          {/* Price Range */}
          <div className="mb-6">
            <h4 className="font-medium mb-2">Price Range</h4>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">${filters.priceRange[0]}</span>
              <span className="text-sm text-gray-600">${filters.priceRange[1]}</span>
            </div>
            <div className="flex space-x-4">
              <div className="w-1/2">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="50"
                  value={filters.priceRange[0]}
                  onChange={(e) => handlePriceChange(e, 0)}
                  className="w-full"
                />
                <label className="text-xs text-gray-500">Min Price</label>
              </div>
              <div className="w-1/2">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="50"
                  value={filters.priceRange[1]}
                  onChange={(e) => handlePriceChange(e, 1)}
                  className="w-full"
                />
                <label className="text-xs text-gray-500">Max Price</label>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-6">
            <h4 className="font-medium mb-2">Rating</h4>
            <div className="flex space-x-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  className={`px-3 py-1 rounded text-sm ${
                    filters.rating === rating ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={() => handleRatingChange(rating === filters.rating ? 0 : rating)}
                >
                  {rating}+
                </button>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="mb-6">
            <h4 className="font-medium mb-2">Amenities</h4>
            <div className="grid grid-cols-2 gap-2">
              {amenitiesList.map((amenity) => (
                <label key={amenity} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={filters.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className="rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          <button onClick={resetFilters} className="w-full py-2 text-sm text-teal-600 hover:text-teal-700 font-medium">
            Reset Filters
          </button>
        </div>
      )}
    </div>
  )
}

export default HotelFilter

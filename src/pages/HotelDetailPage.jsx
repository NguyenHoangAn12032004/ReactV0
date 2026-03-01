"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { Star, MapPin, Wifi, Coffee, Utensils, Car, Dumbbell, PocketIcon as Pool, Check } from "lucide-react"
import RoomCard from "../components/RoomCard"
import { hotelsData } from "../data/hotels"
import { roomsData } from "../data/rooms"

const HotelDetailPage = () => {
  const { id } = useParams()
  const [hotel, setHotel] = useState(null)
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("rooms")

  useEffect(() => {
    // Simulate API call to fetch hotel details
    setTimeout(() => {
      const foundHotel = hotelsData.find((h) => h.id === id)
      setHotel(foundHotel || null)

      // Get rooms for this hotel
      const hotelRooms = roomsData.filter((room) => room.hotelId === id)
      setRooms(hotelRooms)

      setLoading(false)
    }, 500)
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
      </div>
    )
  }

  if (!hotel) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Hotel Not Found</h2>
        <p className="mb-6">The hotel you're looking for doesn't exist or has been removed.</p>
        <Link to="/hotels" className="btn-primary">
          Browse All Hotels
        </Link>
      </div>
    )
  }

  // Map amenity icons
  const amenityIcons = {
    "Free WiFi": <Wifi className="h-5 w-5" />,
    Restaurant: <Utensils className="h-5 w-5" />,
    "Free Parking": <Car className="h-5 w-5" />,
    "Fitness Center": <Dumbbell className="h-5 w-5" />,
    "Swimming Pool": <Pool className="h-5 w-5" />,
    "Room Service": <Coffee className="h-5 w-5" />,
  }

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="mb-6 text-sm">
          <Link to="/" className="text-gray-500 hover:text-teal-600">
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link to="/hotels" className="text-gray-500 hover:text-teal-600">
            Hotels
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-700">{hotel.name}</span>
        </div>

        {/* Hotel Header */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="relative h-64 md:h-96">
            <img src={hotel.image || "/placeholder.svg"} alt={hotel.name} className="w-full h-full object-cover" />
            {hotel.featured && (
              <div className="absolute top-4 left-4 bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Featured
              </div>
            )}
          </div>

          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h1 className="text-2xl md:text-3xl font-bold">{hotel.name}</h1>

              <div className="flex items-center mt-2 md:mt-0">
                <div className="flex items-center bg-teal-50 px-3 py-1 rounded-full">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 mr-1" />
                  <span className="font-medium">{hotel.rating}</span>
                  <span className="text-gray-500 ml-1">({hotel.reviews} reviews)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center text-gray-600 mb-6">
              <MapPin className="h-5 w-5 mr-2" />
              <span>{hotel.location}</span>
            </div>

            <p className="text-gray-700 mb-6">{hotel.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {hotel.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center">
                  {amenityIcons[amenity] || <Check className="h-5 w-5 text-teal-600 mr-2" />}
                  <span className="text-sm">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b">
            <div className="flex">
              <button
                className={`px-6 py-3 text-sm font-medium ${
                  activeTab === "rooms"
                    ? "border-b-2 border-teal-600 text-teal-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("rooms")}
              >
                Rooms
              </button>
              <button
                className={`px-6 py-3 text-sm font-medium ${
                  activeTab === "details"
                    ? "border-b-2 border-teal-600 text-teal-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("details")}
              >
                Details
              </button>
              <button
                className={`px-6 py-3 text-sm font-medium ${
                  activeTab === "reviews"
                    ? "border-b-2 border-teal-600 text-teal-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("reviews")}
              >
                Reviews
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === "rooms" && (
              <div>
                <h2 className="text-xl font-bold mb-4">Available Rooms</h2>
                <div className="space-y-6">
                  {rooms.length > 0 ? (
                    rooms.map((room) => <RoomCard key={room.id} room={room} hotelId={hotel.id} />)
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500">No rooms available at this time.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "details" && (
              <div>
                <h2 className="text-xl font-bold mb-4">Hotel Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-medium text-lg mb-3">About</h3>
                    <p className="text-gray-700 mb-4">{hotel.description}</p>
                    <p className="text-gray-700">
                      {hotel.longDescription ||
                        "Experience luxury and comfort at our premium hotel. We offer a range of amenities to make your stay memorable and relaxing. Our dedicated staff is available 24/7 to assist you with any requests."}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-medium text-lg mb-3">Policies</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium">Check-in</p>
                        <p className="text-gray-700">From 3:00 PM</p>
                      </div>
                      <div>
                        <p className="font-medium">Check-out</p>
                        <p className="text-gray-700">Until 12:00 PM</p>
                      </div>
                      <div>
                        <p className="font-medium">Cancellation</p>
                        <p className="text-gray-700">Free cancellation up to 24 hours before check-in</p>
                      </div>
                      <div>
                        <p className="font-medium">Payment</p>
                        <p className="text-gray-700">We accept all major credit cards</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Guest Reviews</h2>
                  <div className="flex items-center bg-teal-50 px-3 py-1 rounded-full">
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 mr-1" />
                    <span className="font-medium">{hotel.rating}</span>
                    <span className="text-gray-500 ml-1">({hotel.reviews} reviews)</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {[1, 2, 3].map((_, index) => (
                    <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-medium">John Doe</h3>
                          <p className="text-sm text-gray-500">Stayed in June 2023</p>
                        </div>
                        <div className="flex items-center bg-teal-50 px-2 py-1 rounded">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
                          <span className="text-sm font-medium">{4 + (index % 2)}</span>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        {index === 0
                          ? "Excellent hotel with great amenities. The staff was very friendly and helpful. The room was clean and comfortable."
                          : index === 1
                            ? "We had a wonderful stay. The location is perfect for exploring the city. The breakfast was delicious with many options."
                            : "Great value for money. The pool area is beautiful and well maintained. Would definitely stay here again."}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelDetailPage

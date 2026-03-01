import { Link } from "react-router-dom"
import { Star, MapPin } from "lucide-react"

const HotelCard = ({ hotel }) => {
  const { id, name, location, price, rating, image, amenities } = hotel

  return (
    <div className="card group">
      <Link to={`/hotels/${id}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image || "/placeholder.svg"}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {hotel.featured && (
            <div className="absolute top-2 left-2 bg-teal-600 text-white text-xs font-bold px-2 py-1 rounded">
              Featured
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-gray-800 group-hover:text-teal-600 transition-colors">{name}</h3>
            <div className="flex items-center bg-teal-50 px-2 py-1 rounded">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
              <span className="text-sm font-medium">{rating}</span>
            </div>
          </div>

          <div className="flex items-center mt-2 text-gray-500">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{location}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1">
            {amenities.slice(0, 3).map((amenity, index) => (
              <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                {amenity}
              </span>
            ))}
            {amenities.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">+{amenities.length - 3} more</span>
            )}
          </div>

          <div className="mt-4 flex justify-between items-center">
            <div>
              <span className="text-lg font-bold text-gray-800">${price}</span>
              <span className="text-sm text-gray-500"> / night</span>
            </div>
            <span className="text-teal-600 text-sm font-medium group-hover:underline">View Details</span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default HotelCard

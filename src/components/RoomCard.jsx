import { Link } from "react-router-dom"
import { Users, Check } from "lucide-react"

const RoomCard = ({ room, hotelId }) => {
  const { id, name, description, price, capacity, image, amenities } = room

  return (
    <div className="card border border-gray-200 overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/3 h-48 md:h-auto">
          <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
        </div>

        <div className="p-4 md:p-6 md:w-2/3">
          <div className="flex flex-col h-full">
            <div>
              <h3 className="text-xl font-bold text-gray-800">{name}</h3>

              <div className="flex items-center mt-2 text-gray-600">
                <Users className="h-4 w-4 mr-1" />
                <span className="text-sm">
                  Up to {capacity} {capacity === 1 ? "guest" : "guests"}
                </span>
              </div>

              <p className="mt-2 text-gray-600 text-sm">{description}</p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {amenities.slice(0, 4).map((amenity, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-600">
                    <Check className="h-4 w-4 text-teal-600 mr-1" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div className="mb-2 sm:mb-0">
                <span className="text-2xl font-bold text-gray-800">${price}</span>
                <span className="text-gray-500"> / night</span>
              </div>

              <Link to={`/booking/${hotelId}/${id}`} className="btn-primary w-full sm:w-auto">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoomCard

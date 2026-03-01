"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import SearchBar from "../components/SearchBar"
import HotelCard from "../components/HotelCard"
import { ChevronRight, Award, Shield, Clock, CreditCard } from "lucide-react"
import { hotelsData } from "../data/hotels"

const HomePage = () => {
  const [featuredHotels, setFeaturedHotels] = useState([])

  useEffect(() => {
    // Get featured hotels
    const featured = hotelsData.filter((hotel) => hotel.featured).slice(0, 4)

    setFeaturedHotels(featured)
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] bg-gray-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img src="/images/hero-bg.jpg" alt="Luxury hotel view" className="w-full h-full object-cover opacity-50" />
        </div>

        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Stay</h1>
            <p className="text-lg md:text-xl mb-8">
              Discover luxury hotels and resorts at competitive prices. Book your dream vacation today.
            </p>
          </div>

          <div className="mt-4">
            <SearchBar className="max-w-4xl" />
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Featured Hotels</h2>
            <Link to="/hotels" className="flex items-center text-teal-600 hover:text-teal-700">
              View All <ChevronRight className="h-5 w-5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Why Choose LuxStay</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer the best experience for our customers with exclusive benefits and premium service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-600 rounded-full mb-4">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Loyalty Program</h3>
              <p className="text-gray-600">
                Earn points with every stay and redeem them for free nights and exclusive perks.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-600 rounded-full mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Best Price Guarantee</h3>
              <p className="text-gray-600">
                Find a lower price elsewhere? We'll match it and give you an additional 10% off.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-600 rounded-full mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Free Cancellation</h3>
              <p className="text-gray-600">
                Plans change? No problem. Cancel up to 24 hours before check-in at most properties.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-600 rounded-full mb-4">
                <CreditCard className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Secure Payments</h3>
              <p className="text-gray-600">
                Your payment information is always secure with our encrypted payment system.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link to="/benefits" className="btn-primary">
              Learn More About Benefits
            </Link>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Popular Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our most popular destinations and find your next getaway.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative rounded-lg overflow-hidden h-64 group">
              <img
                src="/images/destination-1.jpg"
                alt="New York"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white">New York</h3>
                  <p className="text-white/80">125 properties</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden h-64 group">
              <img
                src="/images/destination-2.jpg"
                alt="Paris"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white">Paris</h3>
                  <p className="text-white/80">87 properties</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden h-64 group">
              <img
                src="/images/destination-3.jpg"
                alt="Tokyo"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white">Tokyo</h3>
                  <p className="text-white/80">103 properties</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 bg-teal-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="mb-6">Get exclusive deals and offers directly to your inbox.</p>

            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-2 rounded-md text-gray-800 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-white text-teal-600 hover:bg-gray-100 px-6 py-2 rounded-md font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

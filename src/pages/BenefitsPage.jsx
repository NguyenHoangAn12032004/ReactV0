"use client"

import { Award, Gift, CreditCard, Clock, Shield, Star, Zap, Heart } from "lucide-react"
import { Link } from "react-router-dom"

const BenefitsPage = () => {
  const benefitTiers = [
    {
      name: "Silver",
      points: "0-999",
      benefits: [
        "10% discount on room rates",
        "Early check-in (subject to availability)",
        "Welcome drink on arrival",
        "Free Wi-Fi",
      ],
      color: "bg-gray-100 text-gray-800 border-gray-300",
    },
    {
      name: "Gold",
      points: "1,000-4,999",
      benefits: [
        "15% discount on room rates",
        "Early check-in and late check-out",
        "Welcome drink and fruit basket",
        "Free Wi-Fi",
        "Room upgrade (subject to availability)",
      ],
      color: "bg-yellow-50 text-yellow-800 border-yellow-300",
    },
    {
      name: "Platinum",
      points: "5,000+",
      benefits: [
        "20% discount on room rates",
        "Guaranteed early check-in and late check-out",
        "Welcome drink, fruit basket, and local gift",
        "Free Wi-Fi and premium entertainment",
        "Guaranteed room upgrade",
        "Free airport transfer",
        "Dedicated concierge service",
      ],
      color: "bg-teal-50 text-teal-800 border-teal-300",
    },
  ]

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="bg-teal-600 text-white rounded-lg overflow-hidden mb-12">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">LuxStay Rewards Program</h1>
              <p className="text-lg mb-6">
                Join our loyalty program and enjoy exclusive benefits, earn points with every stay, and unlock premium
                perks.
              </p>
              <div>
                <Link
                  to="/register"
                  className="inline-block bg-white text-teal-600 hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition-colors"
                >
                  Join Now
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 h-64 md:h-auto relative">
              <img src="/images/benefits-hero.jpg" alt="Luxury hotel benefits" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our rewards program is designed to be simple and rewarding. Here's how you can start earning and enjoying
              benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-600 rounded-full mb-4">
                <CreditCard className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">1. Sign Up</h3>
              <p className="text-gray-600">
                Create an account and automatically join our rewards program. It's completely free!
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-600 rounded-full mb-4">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">2. Earn Points</h3>
              <p className="text-gray-600">
                Earn 10 points for every $1 spent on bookings. Points are credited after your stay.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-600 rounded-full mb-4">
                <Gift className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">3. Enjoy Benefits</h3>
              <p className="text-gray-600">
                Redeem points for free nights, room upgrades, and exclusive perks based on your tier.
              </p>
            </div>
          </div>
        </div>

        {/* Membership Tiers */}
        <div className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Membership Tiers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              As you earn more points, you'll progress through our membership tiers, unlocking more exclusive benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefitTiers.map((tier, index) => (
              <div key={index} className={`border-2 rounded-lg overflow-hidden ${tier.color}`}>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
                  <p className="text-sm mb-4">{tier.points} points</p>

                  <ul className="space-y-2">
                    {tier.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <Star className="h-5 w-5 mr-2 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Benefits */}
        <div className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Additional Benefits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              All members enjoy these core benefits regardless of tier level.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mr-3">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Flexible Cancellation</h3>
              </div>
              <p className="text-gray-600">Members enjoy more flexible cancellation policies than standard bookings.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mr-3">
                  <Shield className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Best Price Guarantee</h3>
              </div>
              <p className="text-gray-600">
                Find a lower price elsewhere? We'll match it and give you additional points.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mr-3">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Exclusive Offers</h3>
              </div>
              <p className="text-gray-600">Access to member-only deals and seasonal promotions throughout the year.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mr-3">
                  <Heart className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Partner Benefits</h3>
              </div>
              <p className="text-gray-600">
                Enjoy discounts with our partners including restaurants, spas, and local attractions.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="divide-y divide-gray-200">
              <div className="p-6">
                <h3 className="text-lg font-medium mb-2">How do I earn points?</h3>
                <p className="text-gray-600">
                  You earn 10 points for every $1 spent on room bookings. Points are credited to your account after you
                  complete your stay.
                </p>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-medium mb-2">When do my points expire?</h3>
                <p className="text-gray-600">
                  Points are valid for 24 months from the date they were earned. Any activity on your account will
                  extend the validity of all your points.
                </p>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-medium mb-2">How do I redeem my points?</h3>
                <p className="text-gray-600">
                  You can redeem points during the booking process. Simply select the "Use Points" option at checkout
                  and choose how many points you want to apply.
                </p>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-medium mb-2">Can I transfer my points to someone else?</h3>
                <p className="text-gray-600">
                  Yes, Gold and Platinum members can transfer points to family members. Contact our customer service to
                  arrange a transfer.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gray-900 text-white rounded-lg overflow-hidden">
          <div className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Join Our Rewards Program Today</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Start earning points and enjoying exclusive benefits with every stay. Sign up is free and takes less than
              a minute.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register"
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-md transition-colors"
              >
                Join Now
              </Link>
              <Link
                to="/hotels"
                className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-3 px-6 rounded-md transition-colors"
              >
                Browse Hotels
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BenefitsPage

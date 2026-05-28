

import React from 'react'
import { MapPin, Clock, Utensils, Calendar, Hash } from 'lucide-react'
import  Button  from "../ui/Button"

  

export default function FoodPantryInfo({
  name = "Neighborhood Food Pantry",
  address = "456 Oak St, Anytown",
  pincode = "12345",
  hours = "10:00 AM - 2:00 PM",
  date = "Tue, Thu",
  services = "Food Pantry",
  direction = "456 Oak St, Anytown, USA 12345"
}) {
  return (
    <div className="max-w-md mx-auto bg-gradient-to-br from-blue-50 to-green-50 rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">{name}</h2>
      <div className="space-y-3 mb-6">
        <p className="text-gray-600 flex items-center">
          <MapPin className="w-5 h-5 mr-2 text-blue-500 flex-shrink-0" />
          <span>{address}</span>
        </p>
        <p className="text-gray-600 flex items-center">
          <Hash className="w-5 h-5 mr-2 text-blue-500 flex-shrink-0" />
          <span>{pincode}</span>
        </p>
        <p className="text-gray-600 flex items-center">
          <Clock className="w-5 h-5 mr-2 text-green-500 flex-shrink-0" />
          <span>{hours}</span>
        </p>
        <p className="text-gray-600 flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-green-500 flex-shrink-0" />
          <span>{date}</span>
        </p>
        <p className="text-gray-600 flex items-center">
          <Utensils className="w-5 h-5 mr-2 text-green-500 flex-shrink-0" />
          <span>{services}</span>
        </p>
      </div>
      <Button 
        className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md"
        onClick={() => {
          // In a real application, you might want to use a mapping service here
          console.log(`Get directions to ${direction}`)
          window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direction)}`, '_blank')
        }}
      >
        <MapPin className="w-5 h-5 mr-2" />
        Get Directions
      </Button>
    </div>
  )
}


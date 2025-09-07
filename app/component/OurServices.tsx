import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const OurServices = () => {
  return (
    <View className="p-6 bg-white">
      <View className="flex-row items-center justify-center mb-4">
        <View className="h-0.5 flex-1 bg-red-600/40" />
        <View className="px-3">
          <Text className="text-red-600 font-bold text-3xl tracking-widest">OUR SERVICES</Text>
        </View>
        <View className="h-0.5 flex-1 bg-red-600/40" />
      </View>
      <Text className="text-4xl font-black text-gray-900 text-start">Premium</Text>
      <Text className="text-4xl font-black text-gray-900 text-start">Solutions For</Text>
      <View className="flex-row justify-start mb-4">
        <Text className="text-4xl font-black text-red-600 mr-2">Vehicle</Text>
        <Text className="text-4xl font-black text-red-600">Auctions</Text>
      </View>

      <Text className="text-gray-600 text-start text-base leading-6 mb-4 px-2">
        Direct access to global auctions with seamless import processes and a premium vehicle selection.
      </Text>
        <Text className="text-gray-600 text-start text-base leading-6 mb-4 px-2">
          Car Corporations BD is a LIVE AUCTION AGENT / IMPORTER / CAR DEALER of reconditioned & brand-new vehicles from all over the world, especially from Japan. We offer clients direct access to AUCTION for purchasing their desired cars.
        </Text>
      

      <View className="flex-row justify-center">
        <TouchableOpacity 
          className="bg-red-600 py-4 px-8 rounded-lg mr-4 shadow-sm shadow-red-800/30 active:bg-red-700"
          activeOpacity={0.9}
        >
          <Text className="text-white font-bold text-base">Explore Services</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className="border border-gray-300 py-4 px-8 rounded-lg bg-white shadow-sm active:bg-gray-50"
          activeOpacity={0.7}
        >
          <Text className="text-gray-800 font-bold text-base">Contact Us</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default OurServices
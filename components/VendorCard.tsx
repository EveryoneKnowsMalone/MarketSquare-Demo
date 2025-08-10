'use client'

import { motion } from 'framer-motion'
import { Star, Package, CheckCircle, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface Vendor {
  id: number
  name: string
  logo: string
  rating: number
  products: number
  category: string
  verified: boolean
}

interface VendorCardProps {
  vendor: Vendor
}

export default function VendorCard({ vendor }: VendorCardProps) {
  return (
    <motion.div
      className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
      whileHover={{ y: -5 }}
    >
      {/* Vendor Header */}
      <div className="relative p-6 pb-4">
        {/* Logo */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={vendor.logo}
              alt={vendor.name}
              fill
              className="object-cover"
            />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                {vendor.name}
              </h3>
              {vendor.verified && (
                <CheckCircle className="w-5 h-5 text-primary-600" />
              )}
            </div>
            <p className="text-sm text-gray-600">{vendor.category}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(vendor.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {vendor.rating} rating
          </span>
        </div>

        {/* Product Count */}
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Package className="w-4 h-4" />
          <span>{vendor.products} products available</span>
        </div>
      </div>

      {/* Vendor Actions */}
      <div className="px-6 pb-6">
        <div className="flex space-x-3">
          <Link
            href={`/vendor/${vendor.id}`}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-center py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
          >
            <span>View Store</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
          
          <button className="px-4 py-3 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
            Follow
          </button>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  )
}

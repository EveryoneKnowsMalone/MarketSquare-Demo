'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface Category {
  name: string
  icon: string
  count: number
  color: string
}

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <Link href={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group-hover:border-primary-200">
          {/* Category Icon */}
          <div className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl group-hover:scale-110 transition-transform duration-200`}>
            {category.icon}
          </div>
          
          {/* Category Name */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {category.name}
          </h3>
          
          {/* Product Count */}
          <p className="text-sm text-gray-600">
            {category.count.toLocaleString()} products
          </p>
          
          {/* Hover Effect */}
          <div className="mt-4 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </div>
      </Link>
    </motion.div>
  )
}

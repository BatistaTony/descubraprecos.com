'use client'

import Image from 'next/image'
import { ExternalLink, ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  product: {
    name: string
    brand: string
    price: number
    currency: string
    url: string
    imageUrl?: string
    platform: string
    inStock: boolean
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleBuyClick = () => {
    window.open(product.url, '_blank', 'noopener,noreferrer')
  }
  
  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'sephora':
        return 'bg-black text-white'
      case 'douglas':
        return 'bg-blue-600 text-white'
      case 'notino':
        return 'bg-orange-500 text-white'
      case 'primor':
        return 'bg-green-600 text-white'
      default:
        return 'bg-gray-600 text-white'
    }
  }
  
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200">
      <div className="relative">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-48 object-cover rounded-t-lg"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const placeholder = target.nextElementSibling as HTMLElement;
              if (placeholder) placeholder.style.display = 'flex';
            }}
          />
        ) : null}
        <div 
          className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center"
          style={{ display: product.imageUrl ? 'none' : 'flex' }}
        >
          <ShoppingCart className="h-12 w-12 text-gray-400" />
        </div>
        <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-semibold ${getPlatformColor(product.platform)}`}>
          {product.platform}
        </div>
        {!product.inStock && (
          <div className="absolute top-2 left-2 px-2 py-1 rounded text-xs font-semibold bg-red-500 text-white">
            Out of Stock
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3">
          {product.brand}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-pink-600">
              {product.price.toFixed(2)}
            </span>
            <span className="text-gray-500 ml-1">
              {product.currency}
            </span>
          </div>
          
          <button
            onClick={handleBuyClick}
            disabled={!product.inStock}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}
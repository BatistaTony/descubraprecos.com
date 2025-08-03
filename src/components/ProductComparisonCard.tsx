'use client'

import Image from 'next/image'
import { ExternalLink, ShoppingCart, TrendingDown } from 'lucide-react'

interface ProductPrice {
  platform: string
  price: number
  currency: string
  url: string
  inStock: boolean
  size?: string
  category: string
}

interface ProductComparisonCardProps {
  product: {
    name: string
    brand: string
    imageUrl?: string
    description?: string
    category: string
    prices: ProductPrice[]
  }
}

export default function ProductComparisonCard({ product }: ProductComparisonCardProps) {
  const sortedPrices = product.prices.sort((a, b) => a.price - b.price)
  const lowestPrice = sortedPrices[0]
  const highestPrice = sortedPrices[sortedPrices.length - 1]
  const savings = highestPrice.price - lowestPrice.price
  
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
  
  const handleBuyClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden">
      {/* Product Header */}
      <div className="relative">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={400}
            height={300}
            className="w-full h-56 object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const placeholder = target.nextElementSibling as HTMLElement;
              if (placeholder) placeholder.style.display = 'flex';
            }}
          />
        ) : null}
        <div 
          className="w-full h-56 bg-gray-100 flex items-center justify-center"
          style={{ display: product.imageUrl ? 'none' : 'flex' }}
        >
          <ShoppingCart className="h-16 w-16 text-gray-400" />
        </div>
        
        {/* Savings Badge */}
        {savings > 0 && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <TrendingDown className="h-4 w-4" />
            Save €{savings.toFixed(2)}
          </div>
        )}
      </div>
      
      {/* Product Info */}
      <div className="p-6">
        {/* Brand - Top Priority */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 rounded text-xs font-semibold ${getPlatformColor('brand')}`}>
              {product.category}
            </span>
          </div>
          <h2 className="font-bold text-xl text-pink-600 mb-1">
            {product.brand}
          </h2>
          <h3 className="font-semibold text-gray-900 text-lg leading-tight">
            {product.name}
          </h3>
        </div>

        {/* Description - Second Priority */}
        {product.description && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-gray-700 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>
        )}
        
        {/* Price List by Size/Category */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">Available Options:</span>
            <span className="text-xs text-gray-500">{product.prices.length} options</span>
          </div>
          
          {sortedPrices.map((price, index) => (
            <div
              key={`${price.platform}-${price.size}-${index}`}
              className={`p-4 rounded-lg border-2 transition-all ${
                index === 0 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {/* Size/Category Info */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {price.size && (
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                      {price.size}
                    </span>
                  )}
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getPlatformColor(price.platform)}`}>
                    {price.platform}
                  </span>
                  {index === 0 && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                      Best Deal
                    </span>
                  )}
                </div>
                {!price.inStock && (
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    Out of Stock
                  </span>
                )}
              </div>

              {/* Price and Buy Button */}
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <div className={`font-bold text-xl ${index === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                    €{price.price.toFixed(2)}
                  </div>
                  {index > 0 && (
                    <div className="text-sm text-red-500">
                      +€{(price.price - lowestPrice.price).toFixed(2)} more
                    </div>
                  )}
                  {price.size && (
                    <div className="text-xs text-gray-500">
                      €{(price.price / parseFloat(price.size.replace(/[^0-9.]/g, ''))).toFixed(2)}/ml
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => handleBuyClick(price.url)}
                  disabled={!price.inStock}
                  className={`inline-flex items-center px-6 py-3 rounded-lg font-medium text-sm transition-colors ${
                    index === 0
                      ? 'bg-green-600 hover:bg-green-700 text-white shadow-md'
                      : 'bg-gray-600 hover:bg-gray-700 text-white'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Price Range Summary */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Price Range:</span>
            <span className="font-semibold text-gray-900">
              €{lowestPrice.price.toFixed(2)} - €{highestPrice.price.toFixed(2)}
            </span>
          </div>
          {savings > 0 && (
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-gray-600">Potential Savings:</span>
              <span className="font-semibold text-green-600">
                €{savings.toFixed(2)} ({((savings / highestPrice.price) * 100).toFixed(1)}%)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
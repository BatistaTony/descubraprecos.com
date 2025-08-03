'use client'

import ProductComparisonCard from './ProductComparisonCard'

interface Product {
  name: string
  brand: string
  price: number
  currency: string
  url: string
  imageUrl?: string
  platform: string
  inStock: boolean
  description?: string
  size?: string
  category: string
}

interface ProductComparisonGridProps {
  products: Product[]
  loading?: boolean
}

interface GroupedProduct {
  name: string
  brand: string
  imageUrl?: string
  description?: string
  category: string
  prices: Array<{
    platform: string
    price: number
    currency: string
    url: string
    inStock: boolean
    size?: string
    category: string
  }>
}

export default function ProductComparisonGrid({ products, loading = false }: ProductComparisonGridProps) {
  // Group products by name and brand
  const groupedProducts = products.reduce((acc, product) => {
    const key = `${product.name}-${product.brand}`.toLowerCase()
    
    if (!acc[key]) {
      acc[key] = {
        name: product.name,
        brand: product.brand,
        imageUrl: product.imageUrl,
        description: product.description,
        category: product.category,
        prices: []
      }
    }
    
    acc[key].prices.push({
      platform: product.platform,
      price: product.price,
      currency: product.currency,
      url: product.url,
      inStock: product.inStock,
      size: product.size,
      category: product.category
    })
    
    return acc
  }, {} as Record<string, GroupedProduct>)
  
  const groupedProductsArray = Object.values(groupedProducts)
  
  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md border border-gray-200 animate-pulse overflow-hidden">
            <div className="w-full h-56 bg-gray-300"></div>
            <div className="p-6">
              <div className="h-6 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded mb-4 w-3/4"></div>
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="h-8 bg-gray-300 rounded w-20"></div>
                    <div className="h-8 bg-gray-300 rounded w-24"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }
  
  if (groupedProductsArray.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto h-32 w-32 text-gray-400 mb-6">
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-full h-full"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">No products found</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Try searching for a different product or adjust your platform filters. 
          Popular searches include foundation, mascara, lipstick, perfume, and serum.
        </p>
      </div>
    )
  }
  
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {groupedProductsArray.map((product, index) => (
          <ProductComparisonCard 
            key={`${product.name}-${product.brand}-${index}`} 
            product={product} 
          />
        ))}
      </div>
      
      {/* Summary Stats */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">Search Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{groupedProductsArray.length}</div>
            <div className="text-sm text-blue-700">Products Found</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">{products.length}</div>
            <div className="text-sm text-blue-700">Price Points</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">
              {new Set(products.map(p => p.platform)).size}
            </div>
            <div className="text-sm text-blue-700">Platforms</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">
              €{Math.min(...products.map(p => p.price)).toFixed(2)}
            </div>
            <div className="text-sm text-blue-700">Lowest Price</div>
          </div>
        </div>
      </div>
    </div>
  )
}
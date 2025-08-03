'use client'

import { useState } from 'react'
import SearchBar from '@/components/SearchBar'
import ProductComparisonGrid from '@/components/ProductComparisonGrid'
import Advertisement from '@/components/Advertisement'
import PlatformFilter from '@/components/PlatformFilter'
import { Sparkles, TrendingUp, Award, Users } from 'lucide-react'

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

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['sephora', 'douglas', 'notino', 'primor'])
  const [hasSearched, setHasSearched] = useState(false)
  
  const handleSearch = async (query: string) => {
    setLoading(true)
    setSearchQuery(query)
    setHasSearched(true)
    
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productName: query,
          platforms: selectedPlatforms.length > 0 ? selectedPlatforms : undefined
        }),
      })
      
      const data = await response.json()
      setProducts(data.results || [])
    } catch (error) {
      console.error('Search failed:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }
  
  const handlePlatformChange = (platforms: string[]) => {
    setSelectedPlatforms(platforms)
    // Re-search if we have a current query
    if (searchQuery && hasSearched) {
      handleSearch(searchQuery)
    }
  }
  
  const stats = [
    { icon: Sparkles, label: 'Products Compared', value: '50,000+' },
    { icon: TrendingUp, label: 'Average Savings', value: '23%' },
    { icon: Award, label: 'Partner Stores', value: '15+' },
    { icon: Users, label: 'Happy Users', value: '10,000+' }
  ]
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Sparkles className="h-8 w-8 text-pink-600" />
              <h1 className="ml-2 text-xl font-bold text-gray-900">
                CosmeticsCompare
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">
                Brands
              </a>
              <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">
                Categories
              </a>
              <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">
                About
              </a>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Header Ad */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <Advertisement position="header" />
      </div>
      
      {/* Hero Section */}
      {!hasSearched && (
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">
                Find the Best Cosmetics Deals
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Compare prices across top European beauty retailers and save money on your favorite products
              </p>
              
              <div className="mb-12">
                <SearchBar onSearch={handleSearch} loading={loading} />
              </div>
              
              {/* Search Suggestions */}
              <div className="mb-8">
                <p className="text-white text-sm opacity-80 mb-4">Try searching for:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['foundation', 'mascara', 'lipstick', 'perfume', 'serum', 'makeup', 'skincare', 'concealer'].map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSearch(term)}
                      className="px-4 py-2 bg-white bg-opacity-20 text-white rounded-full text-sm hover:bg-opacity-30 transition-colors capitalize"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="h-8 w-8 mx-auto mb-2 opacity-80" />
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm opacity-80">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Search Results */}
      {hasSearched && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="space-y-6">
                <PlatformFilter
                  selectedPlatforms={selectedPlatforms}
                  onPlatformChange={handlePlatformChange}
                />
                <Advertisement position="sidebar" />
              </div>
            </div>
            
            {/* Main Content */}
            <div className="lg:w-3/4">
              <div className="mb-6">
                <SearchBar onSearch={handleSearch} loading={loading} />
              </div>
              
              {searchQuery && (
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Results for "{searchQuery}"
                  </h2>
                  <div className="flex items-center gap-4 mb-2">
                    <p className="text-gray-600">
                      Found {products.length} product{products.length !== 1 ? 's' : ''} across {selectedPlatforms.length} platform{selectedPlatforms.length !== 1 ? 's' : ''}
                    </p>
                    {process.env.NODE_ENV === 'development' && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        Demo Mode
                      </span>
                    )}
                  </div>
                </div>
              )}
              
              <ProductComparisonGrid products={products} loading={loading} />
              
              {/* Between Results Ad */}
              {products.length > 8 && (
                <div className="my-8">
                  <Advertisement position="between-results" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Advertisement position="footer" className="mb-8" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Sparkles className="h-6 w-6 text-pink-600" />
                <span className="ml-2 text-lg font-bold text-gray-900">
                  CosmeticsCompare
                </span>
              </div>
              <p className="text-gray-600 text-sm">
                Your trusted companion for finding the best cosmetics deals across Europe.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Partners</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-pink-600">Sephora</a></li>
                <li><a href="#" className="hover:text-pink-600">Douglas</a></li>
                <li><a href="#" className="hover:text-pink-600">Notino</a></li>
                <li><a href="#" className="hover:text-pink-600">Primor</a></li>
                <li><a href="#" className="hover:text-pink-600">View All</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-pink-600">Skincare</a></li>
                <li><a href="#" className="hover:text-pink-600">Makeup</a></li>
                <li><a href="#" className="hover:text-pink-600">Fragrance</a></li>
                <li><a href="#" className="hover:text-pink-600">Hair Care</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-pink-600">About Us</a></li>
                <li><a href="#" className="hover:text-pink-600">Contact</a></li>
                <li><a href="#" className="hover:text-pink-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-pink-600">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600">
              © 2024 CosmeticsCompare. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

interface Ad {
  id: string
  title: string
  description?: string
  imageUrl?: string
  clickUrl: string
  position: string
}

interface AdvertisementProps {
  position: 'header' | 'sidebar' | 'footer' | 'between-results'
  className?: string
}

export default function Advertisement({ position, className = '' }: AdvertisementProps) {
  const [ads, setAds] = useState<Ad[]>([])
  const [currentAdIndex, setCurrentAdIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchAds()
  }, [position])
  
  useEffect(() => {
    if (ads.length > 1) {
      const interval = setInterval(() => {
        setCurrentAdIndex((prev) => (prev + 1) % ads.length)
      }, 10000) // Rotate every 10 seconds
      
      return () => clearInterval(interval)
    }
  }, [ads.length])
  
  const fetchAds = async () => {
    try {
      const response = await fetch(`/api/advertisements?position=${position}`)
      const data = await response.json()
      setAds(data.advertisements || [])
    } catch (error) {
      console.error('Failed to fetch advertisements:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleAdClick = (ad: Ad) => {
    window.open(ad.clickUrl, '_blank', 'noopener,noreferrer')
  }
  
  const handleClose = () => {
    setIsVisible(false)
  }
  
  if (loading) {
    return (
      <div className={`bg-gray-100 animate-pulse ${getPositionClasses(position)} ${className}`}>
        <div className="h-full bg-gray-200 rounded"></div>
      </div>
    )
  }
  
  if (!isVisible || ads.length === 0) {
    return null
  }
  
  const currentAd = ads[currentAdIndex]
  
  return (
    <div className={`relative ${getPositionClasses(position)} ${className}`}>
      <button
        onClick={handleClose}
        className="absolute top-2 right-2 z-10 p-1 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-opacity"
        title="Close ad"
      >
        <X className="h-4 w-4" />
      </button>
      
      <div
        onClick={() => handleAdClick(currentAd)}
        className="cursor-pointer h-full w-full group"
      >
        {currentAd.imageUrl ? (
          <div className="relative h-full w-full overflow-hidden rounded-lg">
            <Image
              src={currentAd.imageUrl}
              alt={currentAd.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            {(currentAd.title || currentAd.description) && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                {currentAd.title && (
                  <h3 className="text-white font-semibold text-sm mb-1">
                    {currentAd.title}
                  </h3>
                )}
                {currentAd.description && (
                  <p className="text-white text-xs opacity-90">
                    {currentAd.description}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="h-full w-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center p-4 group-hover:from-pink-600 group-hover:to-purple-700 transition-colors duration-300">
            <div className="text-center text-white">
              <h3 className="font-semibold mb-2">{currentAd.title}</h3>
              {currentAd.description && (
                <p className="text-sm opacity-90">{currentAd.description}</p>
              )}
            </div>
          </div>
        )}
      </div>
      
      {ads.length > 1 && (
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {ads.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation()
                setCurrentAdIndex(index)
              }}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentAdIndex ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      )}
      
      <div className="absolute top-2 left-2 px-2 py-1 bg-black bg-opacity-50 text-white text-xs rounded">
        Ad
      </div>
    </div>
  )
}

function getPositionClasses(position: string): string {
  switch (position) {
    case 'header':
      return 'h-20 w-full bg-gray-50 border border-gray-200 rounded-lg'
    case 'sidebar':
      return 'h-64 w-full bg-gray-50 border border-gray-200 rounded-lg'
    case 'footer':
      return 'h-16 w-full bg-gray-50 border border-gray-200 rounded-lg'
    case 'between-results':
      return 'h-32 w-full bg-gray-50 border border-gray-200 rounded-lg'
    default:
      return 'h-32 w-full bg-gray-50 border border-gray-200 rounded-lg'
  }
}
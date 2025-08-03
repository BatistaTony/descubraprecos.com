'use client'

import { useState } from 'react'

interface PlatformFilterProps {
  selectedPlatforms: string[]
  onPlatformChange: (platforms: string[]) => void
}

const PLATFORMS = [
  { id: 'sephora', name: 'Sephora', color: 'bg-black' },
  { id: 'douglas', name: 'Douglas', color: 'bg-blue-600' },
  { id: 'notino', name: 'Notino', color: 'bg-orange-500' },
  { id: 'primor', name: 'Primor', color: 'bg-green-600' }
]

export default function PlatformFilter({ selectedPlatforms, onPlatformChange }: PlatformFilterProps) {
  const handlePlatformToggle = (platformId: string) => {
    if (selectedPlatforms.includes(platformId)) {
      onPlatformChange(selectedPlatforms.filter(p => p !== platformId))
    } else {
      onPlatformChange([...selectedPlatforms, platformId])
    }
  }
  
  const selectAll = () => {
    onPlatformChange(PLATFORMS.map(p => p.id))
  }
  
  const clearAll = () => {
    onPlatformChange([])
  }
  
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Platforms</h3>
        <div className="flex space-x-2">
          <button
            onClick={selectAll}
            className="text-sm text-pink-600 hover:text-pink-700 font-medium"
          >
            Select All
          </button>
          <span className="text-gray-300">|</span>
          <button
            onClick={clearAll}
            className="text-sm text-gray-600 hover:text-gray-700 font-medium"
          >
            Clear
          </button>
        </div>
      </div>
      
      <div className="space-y-3">
        {PLATFORMS.map((platform) => (
          <label
            key={platform.id}
            className="flex items-center cursor-pointer group"
          >
            <input
              type="checkbox"
              checked={selectedPlatforms.includes(platform.id)}
              onChange={() => handlePlatformToggle(platform.id)}
              className="sr-only"
            />
            <div className={`relative flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
              selectedPlatforms.includes(platform.id)
                ? 'border-pink-500 bg-pink-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}>
              <div className={`w-4 h-4 ${platform.color} rounded-full flex items-center justify-center`}>
                {selectedPlatforms.includes(platform.id) && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <span className="text-gray-900 font-medium">
                {platform.name}
              </span>
            </div>
          </label>
        ))}
      </div>
      
      {selectedPlatforms.length > 0 && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            Searching in {selectedPlatforms.length} platform{selectedPlatforms.length > 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  )
}
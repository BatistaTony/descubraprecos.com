import { NextRequest, NextResponse } from 'next/server'
import { CosmeticsScraper } from '@/lib/scraper'
import { prisma } from '@/lib/prisma'
import { searchMockProducts } from '@/lib/mockData'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')
  
  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 })
  }
  
  const scraper = new CosmeticsScraper()
  
  try {
    await scraper.initialize()
    const scrapedProducts = await scraper.scrapeAllPlatforms(query)
    
    // Save to database
    for (const scrapedProduct of scrapedProducts) {
      // Check if product exists
      let product = await prisma.product.findFirst({
        where: {
          name: scrapedProduct.name,
          brand: scrapedProduct.brand
        }
      })
      
      // Create product if it doesn't exist
      if (!product) {
        product = await prisma.product.create({
          data: {
            name: scrapedProduct.name,
            brand: scrapedProduct.brand,
            category: 'cosmetics',
            imageUrl: scrapedProduct.imageUrl
          }
        })
      }
      
      // Upsert price data
      const existingPrice = await prisma.price.findFirst({
        where: {
          productId: product.id,
          platform: scrapedProduct.platform
        }
      })
      
      if (existingPrice) {
        await prisma.price.update({
          where: { id: existingPrice.id },
          data: {
            price: scrapedProduct.price,
            currency: scrapedProduct.currency,
            url: scrapedProduct.url,
            inStock: scrapedProduct.inStock,
            scrapedAt: new Date()
          }
        })
      } else {
        await prisma.price.create({
          data: {
            productId: product.id,
            platform: scrapedProduct.platform,
            price: scrapedProduct.price,
            currency: scrapedProduct.currency,
            url: scrapedProduct.url,
            inStock: scrapedProduct.inStock
          }
        })
      }
    }
    
    await scraper.close()
    
    return NextResponse.json({
      query,
      results: scrapedProducts,
      totalResults: scrapedProducts.length
    })
    
  } catch (error) {
    console.error('Search API error:', error)
    await scraper.close()
    return NextResponse.json(
      { error: 'Failed to search products' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { productName, platforms } = await request.json()
    
    if (!productName) {
      return NextResponse.json({ error: 'Product name is required' }, { status: 400 })
    }

    // Use mock data in development mode for testing
    if (process.env.NODE_ENV === 'development') {
      console.log('Using mock data for development')
      const mockResults = searchMockProducts(productName)
      
      // Filter by platforms if specified
      let filteredResults = mockResults
      if (platforms && platforms.length > 0) {
        filteredResults = mockResults.filter(product => 
          platforms.some((platform: string) => 
            product.platform.toLowerCase() === platform.toLowerCase()
          )
        )
      }
      
      return NextResponse.json({
        productName,
        platforms: platforms || ['all'],
        results: filteredResults,
        totalResults: filteredResults.length,
        mock: true
      })
    }
    
    // Production mode - use real scraping
    const scraper = new CosmeticsScraper()
    await scraper.initialize()
    
    let results = []
    
    if (!platforms || platforms.length === 0) {
      results = await scraper.scrapeAllPlatforms(productName)
    } else {
      // Scrape specific platforms
      for (const platform of platforms) {
        switch (platform.toLowerCase()) {
          case 'sephora':
            const sephoraResults = await scraper.scrapeSephora(productName)
            results.push(...sephoraResults)
            break
          case 'douglas':
            const douglasResults = await scraper.scrapeDouglasDE(productName)
            results.push(...douglasResults)
            break
          case 'notino':
            const notinoResults = await scraper.scrapeNotino(productName)
            results.push(...notinoResults)
            break
        }
      }
    }
    
    await scraper.close()
    
    return NextResponse.json({
      productName,
      platforms: platforms || ['all'],
      results: results.sort((a, b) => a.price - b.price),
      totalResults: results.length
    })
    
  } catch (error) {
    console.error('Search POST API error:', error)
    return NextResponse.json(
      { error: 'Failed to search products' },
      { status: 500 }
    )
  }
}
import puppeteer from 'puppeteer'
import * as cheerio from 'cheerio'
import axios from 'axios'

export interface ScrapedProduct {
  name: string
  brand: string
  price: number
  currency: string
  url: string
  imageUrl?: string
  inStock: boolean
  platform: string
}

export class CosmeticsScraper {
  private browser: any
  
  async initialize() {
    this.browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })
  }
  
  async close() {
    if (this.browser) {
      await this.browser.close()
    }
  }
  
  async scrapeSephora(productName: string): Promise<ScrapedProduct[]> {
    const page = await this.browser.newPage()
    const results: ScrapedProduct[] = []
    
    try {
      const searchUrl = `https://www.sephora.com/search?keyword=${encodeURIComponent(productName)}`
      await page.goto(searchUrl, { waitUntil: 'networkidle2' })
      
      const content = await page.content()
      const $ = cheerio.load(content)
      
      $('.ProductTile').each((_, element) => {
        const name = $(element).find('[data-at="product_name"]').text().trim()
        const brand = $(element).find('[data-at="brand_name"]').text().trim()
        const priceText = $(element).find('[data-at="price"]').text().trim()
        const price = parseFloat(priceText.replace(/[^0-9.,]/g, '').replace(',', '.'))
        const url = $(element).find('a').attr('href')
        const imageUrl = $(element).find('img').attr('src')
        
        if (name && brand && price && url) {
          results.push({
            name,
            brand,
            price,
            currency: 'EUR',
            url: `https://www.sephora.com${url}`,
            imageUrl,
            inStock: true,
            platform: 'Sephora'
          })
        }
      })
    } catch (error) {
      console.error('Error scraping Sephora:', error)
    } finally {
      await page.close()
    }
    
    return results.slice(0, 10) // Limit results
  }
  
  async scrapeDouglasDE(productName: string): Promise<ScrapedProduct[]> {
    const page = await this.browser.newPage()
    const results: ScrapedProduct[] = []
    
    try {
      const searchUrl = `https://www.douglas.de/search?brand=&q=${encodeURIComponent(productName)}`
      await page.goto(searchUrl, { waitUntil: 'networkidle2' })
      
      const content = await page.content()
      const $ = cheerio.load(content)
      
      $('.product-tile').each((_, element) => {
        const name = $(element).find('.product-tile__name').text().trim()
        const brand = $(element).find('.product-tile__brand').text().trim()
        const priceText = $(element).find('.product-tile__price').text().trim()
        const price = parseFloat(priceText.replace(/[^0-9.,]/g, '').replace(',', '.'))
        const url = $(element).find('a').attr('href')
        const imageUrl = $(element).find('img').attr('src')
        
        if (name && brand && price && url) {
          results.push({
            name,
            brand,
            price,
            currency: 'EUR',
            url: `https://www.douglas.de${url}`,
            imageUrl,
            inStock: true,
            platform: 'Douglas'
          })
        }
      })
    } catch (error) {
      console.error('Error scraping Douglas:', error)
    } finally {
      await page.close()
    }
    
    return results.slice(0, 10)
  }
  
  async scrapeNotino(productName: string): Promise<ScrapedProduct[]> {
    const page = await this.browser.newPage()
    const results: ScrapedProduct[] = []
    
    try {
      const searchUrl = `https://www.notino.com/search/${encodeURIComponent(productName)}/`
      await page.goto(searchUrl, { waitUntil: 'networkidle2' })
      
      const content = await page.content()
      const $ = cheerio.load(content)
      
      $('.products-list-item').each((_, element) => {
        const name = $(element).find('.pd-name').text().trim()
        const brand = $(element).find('.pd-brand').text().trim()
        const priceText = $(element).find('.pd-price').text().trim()
        const price = parseFloat(priceText.replace(/[^0-9.,]/g, '').replace(',', '.'))
        const url = $(element).find('a').attr('href')
        const imageUrl = $(element).find('img').attr('src')
        
        if (name && brand && price && url) {
          results.push({
            name,
            brand,
            price,
            currency: 'EUR',
            url: url.startsWith('http') ? url : `https://www.notino.com${url}`,
            imageUrl,
            inStock: true,
            platform: 'Notino'
          })
        }
      })
    } catch (error) {
      console.error('Error scraping Notino:', error)
    } finally {
      await page.close()
    }
    
    return results.slice(0, 10)
  }
  
  async scrapeAllPlatforms(productName: string): Promise<ScrapedProduct[]> {
    const allResults = await Promise.allSettled([
      this.scrapeSephora(productName),
      this.scrapeDouglasDE(productName),
      this.scrapeNotino(productName)
    ])
    
    const products: ScrapedProduct[] = []
    
    allResults.forEach((result) => {
      if (result.status === 'fulfilled') {
        products.push(...result.value)
      }
    })
    
    // Sort by price (lowest first)
    return products.sort((a, b) => a.price - b.price)
  }
}
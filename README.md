# CosmeticsCompare

A modern web application for comparing cosmetics prices across European platforms. Built with Next.js 15, TypeScript, Tailwind CSS, and Prisma.

## Features

- 🔍 **Smart Search**: Search cosmetics products across multiple European platforms
- 💰 **Price Comparison**: Compare prices from Sephora, Douglas, Notino, and more
- 🤖 **Web Scraping**: Real-time price scraping using Puppeteer
- 📱 **Responsive Design**: Beautiful, mobile-first design with Tailwind CSS
- 💾 **Database Storage**: Product and price data stored with Prisma & SQLite
- 📊 **Advertisement Integration**: Multiple ad placement areas for monetization
- 🎯 **Partner Integration**: Partner management system for affiliate links

## Supported Platforms

- **Sephora** - Leading beauty retailer
- **Douglas** - German beauty chain
- **Notino** - European perfume and cosmetics store

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: Prisma ORM with SQLite
- **Web Scraping**: Puppeteer, Cheerio, Axios
- **Icons**: Lucide React
- **Development**: ESLint, TypeScript

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up the database**
   ```bash
   npm run db:push
   npm run db:seed
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

## Environment Variables

The `.env` file contains configuration for:

```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Web Scraping Configuration
PUPPETEER_EXECUTABLE_PATH=""
SCRAPING_RATE_LIMIT=5000

# Partner API Keys (add as needed)
SEPHORA_API_KEY=""
DOUGLAS_API_KEY=""
NOTINO_API_KEY=""

# Advertisement Configuration
GOOGLE_ADSENSE_ID=""
PARTNER_COMMISSION_RATE=0.05
```

## API Endpoints

### Search Products
```http
POST /api/search
Content-Type: application/json

{
  "productName": "foundation",
  "platforms": ["sephora", "douglas", "notino"]
}
```

### Get Products
```http
GET /api/products?page=1&limit=20&category=cosmetics&brand=dior
```

### Get Advertisements
```http
GET /api/advertisements?position=header
```

## Database Schema

The application uses the following main entities:

- **Products**: Store product information (name, brand, category, etc.)
- **Prices**: Track prices from different platforms with timestamps
- **Partners**: Manage affiliate partner information
- **Advertisements**: Store ad content for different positions

## Advertisement Positions

The application supports ads in multiple positions:

- **Header**: Top banner ads
- **Sidebar**: Side panel ads on search results
- **Footer**: Bottom banner ads
- **Between Results**: Ads displayed between product results

## Development Scripts

```bash
# Development
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema changes
npm run db:seed      # Seed database with sample data
```

## Legal Considerations

- **Terms of Service**: Always respect the terms of service of scraped websites
- **Rate Limiting**: Implement appropriate delays between requests
- **Robots.txt**: Respect robots.txt files where applicable
- **Data Usage**: Only scrape publicly available information
- **Affiliate Disclosure**: Properly disclose affiliate relationships

## Deploy on Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

## License

This project is licensed under the MIT License.

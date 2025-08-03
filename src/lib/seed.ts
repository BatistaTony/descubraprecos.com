import { prisma } from './prisma'

async function seedDatabase() {
  try {
    // Create sample partners
    const partners = await Promise.all([
      prisma.partner.create({
        data: {
          name: 'Sephora',
          logoUrl: '/logos/sephora.png',
          websiteUrl: 'https://www.sephora.com',
          commission: 0.05,
          isActive: true
        }
      }),
      prisma.partner.create({
        data: {
          name: 'Douglas',
          logoUrl: '/logos/douglas.png',
          websiteUrl: 'https://www.douglas.de',
          commission: 0.04,
          isActive: true
        }
      }),
      prisma.partner.create({
        data: {
          name: 'Notino',
          logoUrl: '/logos/notino.png',
          websiteUrl: 'https://www.notino.com',
          commission: 0.06,
          isActive: true
        }
      })
    ])
    
    // Create sample advertisements
    const ads = await Promise.all([
      prisma.advertisement.create({
        data: {
          title: 'Summer Beauty Sale',
          description: 'Up to 50% off on selected cosmetics',
          imageUrl: '/ads/summer-sale.jpg',
          clickUrl: 'https://example.com/summer-sale',
          position: 'header',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-12-31'),
          isActive: true
        }
      }),
      prisma.advertisement.create({
        data: {
          title: 'Premium Skincare Collection',
          description: 'Discover the best skincare products',
          clickUrl: 'https://example.com/skincare',
          position: 'sidebar',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-12-31'),
          isActive: true
        }
      }),
      prisma.advertisement.create({
        data: {
          title: 'Beauty Tips & Trends',
          description: 'Stay updated with the latest beauty trends',
          clickUrl: 'https://example.com/blog',
          position: 'footer',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-12-31'),
          isActive: true
        }
      })
    ])
    
    console.log('Database seeded successfully!')
    console.log(`Created ${partners.length} partners`)
    console.log(`Created ${ads.length} advertisements`)
    
  } catch (error) {
    console.error('Error seeding database:', error)
  } finally {
    await prisma.$disconnect()
  }
}

if (require.main === module) {
  seedDatabase()
}

export { seedDatabase }
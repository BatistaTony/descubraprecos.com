import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')
  const category = searchParams.get('category')
  const brand = searchParams.get('brand')
  const sortBy = searchParams.get('sortBy') || 'createdAt'
  const sortOrder = searchParams.get('sortOrder') || 'desc'
  
  try {
    const where: any = {}
    
    if (category) {
      where.category = category
    }
    
    if (brand) {
      where.brand = {
        contains: brand,
        mode: 'insensitive'
      }
    }
    
    const products = await prisma.product.findMany({
      where,
      include: {
        prices: {
          orderBy: {
            price: 'asc'
          }
        }
      },
      orderBy: {
        [sortBy]: sortOrder as 'asc' | 'desc'
      },
      skip: (page - 1) * limit,
      take: limit
    })
    
    const totalProducts = await prisma.product.count({ where })
    
    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total: totalProducts,
        totalPages: Math.ceil(totalProducts / limit)
      }
    })
    
  } catch (error) {
    console.error('Products API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, brand, category, description, imageUrl } = await request.json()
    
    if (!name || !brand) {
      return NextResponse.json(
        { error: 'Name and brand are required' },
        { status: 400 }
      )
    }
    
    const product = await prisma.product.create({
      data: {
        name,
        brand,
        category: category || 'cosmetics',
        description,
        imageUrl
      }
    })
    
    return NextResponse.json(product, { status: 201 })
    
  } catch (error) {
    console.error('Product creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
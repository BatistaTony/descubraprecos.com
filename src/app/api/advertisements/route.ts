import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const position = searchParams.get('position')
  
  try {
    const where: any = {
      isActive: true,
      startDate: {
        lte: new Date()
      },
      endDate: {
        gte: new Date()
      }
    }
    
    if (position) {
      where.position = position
    }
    
    const advertisements = await prisma.advertisement.findMany({
      where,
      orderBy: {
        createdAt: 'desc'
      }
    })
    
    return NextResponse.json({ advertisements })
    
  } catch (error) {
    console.error('Advertisements API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch advertisements' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const {
      title,
      description,
      imageUrl,
      clickUrl,
      position,
      startDate,
      endDate
    } = await request.json()
    
    if (!title || !clickUrl || !position || !startDate || !endDate) {
      return NextResponse.json(
        { error: 'Required fields: title, clickUrl, position, startDate, endDate' },
        { status: 400 }
      )
    }
    
    const advertisement = await prisma.advertisement.create({
      data: {
        title,
        description,
        imageUrl,
        clickUrl,
        position,
        startDate: new Date(startDate),
        endDate: new Date(endDate)
      }
    })
    
    return NextResponse.json(advertisement, { status: 201 })
    
  } catch (error) {
    console.error('Advertisement creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create advertisement' },
      { status: 500 }
    )
  }
}
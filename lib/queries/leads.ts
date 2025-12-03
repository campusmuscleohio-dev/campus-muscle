'use server'

import { db } from '@/lib/db'
import { Prisma } from '@prisma/client'

export type LeadWithHomeowner = Prisma.PropertyGetPayload<{
  include: { homeowners: true }
}>

export type LeadsFilters = {
  status?: string
  propertyType?: string
  city?: string
  minPrice?: number
  maxPrice?: number
  fromDate?: Date
  toDate?: Date
  searchQuery?: string
}

export type SortConfig = {
  field: string
  direction: 'asc' | 'desc'
}

export async function getLeads({
  page = 1,
  pageSize = 50,
  filters = {},
  sort = { field: 'listing_date', direction: 'desc' as const }
}: {
  page?: number
  pageSize?: number
  filters?: LeadsFilters
  sort?: SortConfig
}) {
  const skip = (page - 1) * pageSize

  // Build where clause from filters
  const where: Prisma.PropertyWhereInput = {}

  if (filters.status) {
    where.status = filters.status
  }

  if (filters.propertyType) {
    where.property_type = filters.propertyType
  }

  if (filters.city) {
    where.city = { contains: filters.city, mode: 'insensitive' }
  }

  if (filters.minPrice || filters.maxPrice) {
    where.price = {}
    if (filters.minPrice) where.price.gte = filters.minPrice
    if (filters.maxPrice) where.price.lte = filters.maxPrice
  }

  if (filters.fromDate || filters.toDate) {
    where.listing_date = {}
    if (filters.fromDate) where.listing_date.gte = filters.fromDate
    if (filters.toDate) where.listing_date.lte = filters.toDate
  }

  if (filters.searchQuery) {
    where.OR = [
      { address: { contains: filters.searchQuery, mode: 'insensitive' } },
      { city: { contains: filters.searchQuery, mode: 'insensitive' } },
      { zipcode: { contains: filters.searchQuery, mode: 'insensitive' } },
    ]
  }

  // Build orderBy
  const orderBy: Prisma.PropertyOrderByWithRelationInput = {
    [sort.field]: sort.direction
  }

  try {
    const [leads, total] = await Promise.all([
      db.property.findMany({
        where,
        include: {
          homeowners: true
        },
        orderBy,
        skip,
        take: pageSize,
      }),
      db.property.count({ where })
    ])

    return {
      leads,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize)
      }
    }
  } catch (error) {
    console.error('Error fetching leads:', error)
    return {
      leads: [],
      pagination: {
        page: 1,
        pageSize,
        total: 0,
        totalPages: 0
      }
    }
  }
}

export async function getFilterOptions() {
  try {
    const [statuses, propertyTypes, cities] = await Promise.all([
      db.property.findMany({
        where: { status: { not: null } },
        select: { status: true },
        distinct: ['status']
      }),
      db.property.findMany({
        where: { property_type: { not: null } },
        select: { property_type: true },
        distinct: ['property_type']
      }),
      db.property.findMany({
        where: { city: { not: null } },
        select: { city: true },
        distinct: ['city']
      })
    ])

    return {
      statuses: statuses.map(s => s.status).filter(Boolean) as string[],
      propertyTypes: propertyTypes.map(p => p.property_type).filter(Boolean) as string[],
      cities: cities.map(c => c.city).filter(Boolean) as string[]
    }
  } catch (error) {
    console.error('Error fetching filter options:', error)
    return {
      statuses: [],
      propertyTypes: [],
      cities: []
    }
  }
}

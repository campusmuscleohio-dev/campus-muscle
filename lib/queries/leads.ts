'use server'

import { db } from '@/lib/db'
import { Prisma } from '@prisma/client'
import { isAuthenticated } from '@/lib/auth-utils'

export type LeadWithHomeowner = Prisma.PropertyGetPayload<{
  include: {
    homeowners: {
      include: {
        phone_numbers: true
      }
    }
  }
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
  hasContact?: boolean
  excludeLLCs?: boolean
  contactedStatus?: 'all' | 'contacted' | 'not_contacted'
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
  const authenticated = await isAuthenticated()
  if (!authenticated) {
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
      { homeowners: { some: { first_name: { contains: filters.searchQuery, mode: 'insensitive' } } } },
      { homeowners: { some: { last_name: { contains: filters.searchQuery, mode: 'insensitive' } } } },
      { homeowners: { some: { phone_numbers: { some: { phone_number: { contains: filters.searchQuery } } } } } },
    ]
  }

  if (filters.hasContact) {
    where.homeowners = {
      some: {}
    }
  }

  if (filters.excludeLLCs) {
    where.homeowners = {
      ...where.homeowners,
      none: {
        OR: [
          { last_name: { contains: 'LLC', mode: 'insensitive' } },
          { last_name: { contains: 'L.L.C', mode: 'insensitive' } },
          { last_name: { contains: 'Inc', mode: 'insensitive' } },
          { last_name: { contains: 'Corp', mode: 'insensitive' } },
          { last_name: { contains: 'Company', mode: 'insensitive' } },
          { last_name: { contains: 'Trust', mode: 'insensitive' } },
          { last_name: { contains: 'LP', mode: 'insensitive' } },
          { last_name: { contains: 'LLP', mode: 'insensitive' } },
          { first_name: { contains: 'LLC', mode: 'insensitive' } },
          { first_name: { contains: 'L.L.C', mode: 'insensitive' } },
          { first_name: { contains: 'Inc', mode: 'insensitive' } },
          { first_name: { contains: 'Corp', mode: 'insensitive' } },
          { first_name: { contains: 'Company', mode: 'insensitive' } },
          { first_name: { contains: 'Trust', mode: 'insensitive' } },
          { first_name: { contains: 'LP', mode: 'insensitive' } },
          { first_name: { contains: 'LLP', mode: 'insensitive' } },
        ]
      }
    }
  }

  if (filters.contactedStatus === 'contacted') {
    where.homeowners = {
      ...where.homeowners,
      some: {
        contacted: true
      }
    }
  } else if (filters.contactedStatus === 'not_contacted') {
    where.homeowners = {
      ...where.homeowners,
      some: {
        contacted: false
      }
    }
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
          homeowners: {
            include: {
              phone_numbers: {
                orderBy: {
                  priority: 'asc'
                }
              }
            }
          }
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
  const authenticated = await isAuthenticated()
  if (!authenticated) {
    return {
      statuses: [],
      propertyTypes: [],
      cities: []
    }
  }

  try {
    const [statuses, propertyTypes, cities] = await Promise.all([
      db.property.findMany({
        select: { status: true },
        distinct: ['status']
      }),
      db.property.findMany({
        select: { property_type: true },
        distinct: ['property_type']
      }),
      db.property.findMany({
        select: { city: true },
        distinct: ['city']
      })
    ])

    return {
      statuses: statuses.map(s => s.status),
      propertyTypes: propertyTypes.map(p => p.property_type),
      cities: cities.map(c => c.city)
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

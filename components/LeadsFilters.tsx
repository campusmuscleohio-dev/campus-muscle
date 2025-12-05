'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Search, Filter, X } from 'lucide-react'
import type { LeadsFilters } from '@/lib/queries/leads'

interface LeadsFiltersProps {
  onFilterChange: (filters: LeadsFilters) => void
  filterOptions: {
    statuses: string[]
    propertyTypes: string[]
    cities: string[]
  }
}

export default function LeadsFiltersComponent({ onFilterChange, filterOptions }: LeadsFiltersProps) {
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<LeadsFilters>({})

  const handleFilterChange = (key: keyof LeadsFilters, value: string | number | boolean | Date | undefined) => {
    const newFilters = { ...filters, [key]: value || undefined }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    setFilters({})
    onFilterChange({})
  }

  const activeFilterCount = Object.values(filters).filter(v => v !== undefined && v !== '').length

  return (
    <div className="bg-[#FFFBF4] rounded-lg shadow-lg border border-[#F2E4DE] p-4">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9F4C49]" />
          <input
            type="text"
            placeholder="Search by address, city, zipcode, name, or phone..."
            value={filters.searchQuery || ''}
            onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE]"
          />
        </div>

        <Button
          onClick={() => setShowFilters(!showFilters)}
          variant="outline"
          className="relative"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#D91D18] text-white text-xs rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>

        {activeFilterCount > 0 && (
          <Button onClick={clearFilters} variant="ghost">
            <X className="w-4 h-4 mr-2" />
            Clear
          </Button>
        )}
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-[#F2E4DE]">
          {/* Filter Checkboxes */}
          <div className="mb-4 grid md:grid-cols-2 gap-3">
            <div className="p-3 bg-[#FFF6EE] rounded-lg border border-[#F2E4DE]">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.hasContact || false}
                  onChange={(e) => handleFilterChange('hasContact', e.target.checked || undefined)}
                  className="w-4 h-4 text-[#D91D18] bg-[#FFFBF4] border-[#F2E4DE] rounded focus:ring-2 focus:ring-[#D91D18] cursor-pointer"
                />
                <span className="text-sm font-medium text-[#000E0D]">Only show properties with homeowner contact</span>
              </label>
            </div>

            <div className="p-3 bg-[#FFF6EE] rounded-lg border border-[#F2E4DE]">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.excludeLLCs || false}
                  onChange={(e) => handleFilterChange('excludeLLCs', e.target.checked || undefined)}
                  className="w-4 h-4 text-[#D91D18] bg-[#FFFBF4] border-[#F2E4DE] rounded focus:ring-2 focus:ring-[#D91D18] cursor-pointer"
                />
                <span className="text-sm font-medium text-[#000E0D]">Exclude properties owned by LLCs/corporations</span>
              </label>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Contacted Status */}
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">Contacted Status</label>
              <select
                value={filters.contactedStatus || 'all'}
                onChange={(e) => handleFilterChange('contactedStatus', e.target.value === 'all' ? undefined : e.target.value)}
                className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] bg-[#FFF6EE]"
              >
                <option value="all">All Leads</option>
                <option value="contacted">Contacted Only</option>
                <option value="not_contacted">Not Contacted Only</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">Property Status</label>
              <select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] bg-[#FFF6EE]"
              >
                <option value="">All Statuses</option>
                {filterOptions.statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

          {/* Property Type */}
          <div>
            <label className="block text-sm font-medium text-[#000E0D] mb-2">Property Type</label>
            <select
              value={filters.propertyType || ''}
              onChange={(e) => handleFilterChange('propertyType', e.target.value)}
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] bg-[#FFF6EE]"
            >
              <option value="">All Types</option>
              {filterOptions.propertyTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-[#000E0D] mb-2">City</label>
            <select
              value={filters.city || ''}
              onChange={(e) => handleFilterChange('city', e.target.value)}
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] bg-[#FFF6EE]"
            >
              <option value="">All Cities</option>
              {filterOptions.cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-[#000E0D] mb-2">Price Range</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
                className="w-1/2 px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] bg-[#FFF6EE]"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                className="w-1/2 px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] bg-[#FFF6EE]"
              />
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  )
}

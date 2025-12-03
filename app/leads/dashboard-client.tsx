'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import LeadsTable from '@/components/LeadsTable'
import LeadsFiltersComponent from '@/components/LeadsFilters'
import Pagination from '@/components/Pagination'
import { theme } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { LogOut } from 'lucide-react'
import { getLeads, getFilterOptions } from '@/lib/queries/leads'
import { logout } from '@/lib/auth-utils'
import type { LeadsFilters, SortConfig, LeadWithHomeowner } from '@/lib/queries/leads'

interface DashboardClientProps {
  initialLeads: LeadWithHomeowner[]
  initialPagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
  initialFilterOptions: {
    statuses: string[]
    propertyTypes: string[]
    cities: string[]
  }
}

export default function DashboardClient({ initialLeads, initialPagination, initialFilterOptions }: DashboardClientProps) {
  const [leads, setLeads] = useState<LeadWithHomeowner[]>(initialLeads)
  const [pagination, setPagination] = useState(initialPagination)
  const [filters, setFilters] = useState<LeadsFilters>({})
  const [sort, setSort] = useState<SortConfig>({ field: 'listing_date', direction: 'desc' })
  const [filterOptions] = useState(initialFilterOptions)
  const [isLoading, setIsLoading] = useState(false)

  // Fetch leads when filters/sort/page change
  useEffect(() => {
    const fetchLeads = async () => {
      setIsLoading(true)
      const result = await getLeads({
        page: pagination.page,
        pageSize: 50,
        filters,
        sort
      })
      setLeads(result.leads)
      setPagination(result.pagination)
      setIsLoading(false)
    }
    fetchLeads()
  }, [filters, sort, pagination.page])

  const handleSort = (field: string) => {
    setSort(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  const handleFilterChange = (newFilters: LeadsFilters) => {
    setFilters(newFilters)
    setPagination(prev => ({ ...prev, page: 1 })) // Reset to page 1 on filter change
  }

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, page }))
  }

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF6EE] via-[#FFFBF4] to-[#F2E4DE]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#F2E4DE] bg-[#FFFBF4]/95 backdrop-blur-sm shadow-md">
        <div className={cn(theme.spacing.container, "h-16 flex items-center justify-between")}>
          <div>
            <h1 className={cn("text-2xl font-bold", theme.gradients.text.heading)}>
              Leads Dashboard
            </h1>
            <p className="text-sm text-[#9F4C49]">Campus Muscle Property Leads</p>
          </div>

          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className={cn(theme.spacing.container, theme.spacing.section)}>
        <div className="space-y-6">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#FFFBF4] rounded-lg p-4 border border-[#F2E4DE]">
              <p className="text-sm text-[#9F4C49]">Total Leads</p>
              <p className="text-2xl font-bold text-[#D91D18]">{pagination.total}</p>
            </div>
            <div className="bg-[#FFFBF4] rounded-lg p-4 border border-[#F2E4DE]">
              <p className="text-sm text-[#9F4C49]">Current Page</p>
              <p className="text-2xl font-bold text-[#000E0D]">{pagination.page} / {pagination.totalPages}</p>
            </div>
            <div className="bg-[#FFFBF4] rounded-lg p-4 border border-[#F2E4DE]">
              <p className="text-sm text-[#9F4C49]">Active Filters</p>
              <p className="text-2xl font-bold text-[#000E0D]">
                {Object.values(filters).filter(v => v !== undefined && v !== '').length}
              </p>
            </div>
            <div className="bg-[#FFFBF4] rounded-lg p-4 border border-[#F2E4DE]">
              <p className="text-sm text-[#9F4C49]">Per Page</p>
              <p className="text-2xl font-bold text-[#000E0D]">50</p>
            </div>
          </div>

          {/* Filters */}
          <LeadsFiltersComponent
            onFilterChange={handleFilterChange}
            filterOptions={filterOptions}
          />

          {/* Table */}
          {isLoading ? (
            <div className="bg-[#FFFBF4] rounded-lg shadow-lg border border-[#F2E4DE] p-12 text-center">
              <div className="inline-block w-8 h-8 border-4 border-[#D91D18] border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-[#9F4C49]">Loading leads...</p>
            </div>
          ) : (
            <>
              <LeadsTable
                leads={leads}
                onSort={handleSort}
                sortField={sort.field}
                sortDirection={sort.direction}
              />

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex justify-center">
                  <Pagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}

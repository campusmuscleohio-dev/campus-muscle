import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth-utils'
import { getLeads, getFilterOptions } from '@/lib/queries/leads'
import DashboardClient from './dashboard-client'

// Revalidate cached page data every 5 minutes
export const revalidate = 300

export default async function LeadsPage() {
  // Check authentication
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    redirect('/leads/login')
  }

  // Fetch initial data
  const [leadsResult, filterOptions] = await Promise.all([
    getLeads({
      page: 1,
      pageSize: 50,
      filters: {},
      sort: { field: 'listing_date', direction: 'desc' }
    }),
    getFilterOptions()
  ])

  return (
    <DashboardClient
      initialLeads={leadsResult.leads}
      initialPagination={leadsResult.pagination}
      initialFilterOptions={filterOptions}
    />
  )
}
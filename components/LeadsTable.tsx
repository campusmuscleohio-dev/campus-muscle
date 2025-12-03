'use client'

import { useState, Fragment, useEffect } from 'react'
import { ChevronDown, ChevronUp, Phone, Mail, ExternalLink, Check, X, Edit2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { LeadWithHomeowner } from '@/lib/queries/leads'
import { updateHomeownerContacted, updateHomeownerJobCost } from '@/lib/actions/homeowner'

// Extract the Homeowner type from LeadWithHomeowner
type HomeownerFromLead = LeadWithHomeowner['homeowners'][number]

type PhoneNumber = {
  phone_number: string
  activity_score: number | null
  is_valid: boolean | null
  dnc: boolean | null
  type: string | null
}

type Homeowner = {
  id: number
  first_name: string | null
  last_name: string | null
  emails: unknown
  phone_numbers: PhoneNumber[]
  address_name_match: boolean | null
  deceased: boolean
  litigator: boolean
  tcpa_blacklisted: boolean
  contacted: boolean
  job_cost: number | null
  paid_out: boolean
}

interface LeadsTableProps {
  leads: LeadWithHomeowner[]
  onSort: (field: string) => void
  sortField: string
  sortDirection: 'asc' | 'desc'
  onRefresh?: () => void
}

export default function LeadsTable({ leads, onSort, sortField, sortDirection, onRefresh }: LeadsTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())
  const [editingJobCost, setEditingJobCost] = useState<number | null>(null)
  const [jobCostValue, setJobCostValue] = useState<string>('')
  const [localLeads, setLocalLeads] = useState<LeadWithHomeowner[]>(leads)

  // Update local state when leads prop changes
  useEffect(() => {
    setLocalLeads(leads)
  }, [leads])

  const toggleRow = (id: string) => {
    setExpandedRows(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleContactedToggle = async (homeownerId: number, currentValue: boolean) => {
    // Optimistic update
    setLocalLeads(prevLeads =>
      prevLeads.map(lead => ({
        ...lead,
        homeowners: lead.homeowners.map((ho: HomeownerFromLead) =>
          ho.id === homeownerId ? { ...ho, contacted: !currentValue } : ho
        )
      }))
    )

    const result = await updateHomeownerContacted(homeownerId, !currentValue)

    // If update failed, revert
    if (!result.success) {
      setLocalLeads(leads)
    }

    // Trigger refresh if available
    if (onRefresh) {
      onRefresh()
    }
  }

  const handleJobCostEdit = (homeownerId: number, currentValue: number | null) => {
    setEditingJobCost(homeownerId)
    setJobCostValue(currentValue?.toString() || '')
  }

  const handleJobCostSave = async (homeownerId: number) => {
    const value = jobCostValue === '' ? null : parseInt(jobCostValue)

    // Optimistic update
    setLocalLeads(prevLeads =>
      prevLeads.map(lead => ({
        ...lead,
        homeowners: lead.homeowners.map((ho: HomeownerFromLead) =>
          ho.id === homeownerId ? { ...ho, job_cost: value } : ho
        )
      }))
    )

    const result = await updateHomeownerJobCost(homeownerId, value)

    setEditingJobCost(null)
    setJobCostValue('')

    // If update failed, revert
    if (!result.success) {
      setLocalLeads(leads)
    }

    // Trigger refresh if available
    if (onRefresh) {
      onRefresh()
    }
  }

  const handleJobCostCancel = () => {
    setEditingJobCost(null)
    setJobCostValue('')
  }

  const SortButton = ({ field, label }: { field: string; label: string }) => (
    <button
      onClick={() => onSort(field)}
      className="flex items-center gap-1 hover:text-[#D91D18] transition-colors"
    >
      {label}
      {sortField === field && (
        sortDirection === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
      )}
    </button>
  )

  const formatPrice = (price: number | null) => {
    if (!price) return 'N/A'
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price)
  }

  const formatDate = (date: Date | null) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const getPrimaryContact = (homeowner: Homeowner) => {
    const emails = homeowner.emails ? (Array.isArray(homeowner.emails) ? homeowner.emails : [homeowner.emails]) : []
    const phones = homeowner.phone_numbers || []
    const primaryPhone = phones.length > 0 ? phones[0].phone_number : 'N/A'

    return {
      email: emails[0] || 'N/A',
      phone: primaryPhone,
      allEmails: emails,
      allPhones: phones
    }
  }

  if (localLeads.length === 0) {
    return (
      <div className="bg-[#FFFBF4] rounded-lg shadow-lg border border-[#F2E4DE] p-12 text-center">
        <p className="text-[#9F4C49]">No leads found matching your filters.</p>
      </div>
    )
  }

  return (
    <div className="bg-[#FFFBF4] rounded-lg shadow-lg border border-[#F2E4DE] overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#000E0D] text-[#FFF6EE]">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">Expand</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                <SortButton field="address" label="Address" />
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                <SortButton field="price" label="Price" />
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                <SortButton field="status" label="Status" />
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                <SortButton field="listing_date" label="Listed" />
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                <SortButton field="created_at" label="Added At" />
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Owner</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Primary Contact</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Contacted</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Job Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2E4DE]">
            {localLeads.map((lead) => {
              const isExpanded = expandedRows.has(lead.redfin_id)
              const homeowner = lead.homeowners[0]
              const contact = homeowner ? getPrimaryContact(homeowner) : null

              const isHighRisk = homeowner && (homeowner.litigator || homeowner.tcpa_blacklisted)

              return (
                <Fragment key={lead.redfin_id}>
                  {/* Main Row */}
                  <tr
                    className={cn(
                      "transition-colors",
                      isHighRisk
                        ? "bg-red-200"
                        : "hover:bg-[#FFF6EE]"
                    )}
                  >
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleRow(lead.redfin_id)}
                        className="p-1 hover:bg-[#D91D18]/10 rounded transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-[#D91D18]" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#9F4C49]" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative group">
                        <div className="font-medium text-[#000E0D]">{lead.address || 'N/A'}</div>
                        <div className="text-sm text-[#9F4C49]">
                          {lead.city}, {lead.state} {lead.zipcode}
                        </div>
                        {lead.property_type && (
                          <span className="absolute bottom-full left-0 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {lead.property_type}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#D91D18]">
                      {formatPrice(lead.price)}
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "inline-block px-2 py-1 rounded-full text-xs font-medium",
                        lead.status === 'Active' ? "bg-green-100 text-green-800" :
                        lead.status === 'Pending' ? "bg-yellow-100 text-yellow-800" :
                        "bg-gray-100 text-gray-800"
                      )}>
                        {lead.status || 'Unknown'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#000E0D]">{formatDate(lead.listing_date)}</td>
                    <td className="px-4 py-3 text-[#000E0D]">{formatDate(lead.created_at)}</td>
                    <td className="px-4 py-3">
                      {homeowner ? (
                        <div>
                          <div className="font-medium text-[#000E0D]">
                            {homeowner.first_name} {homeowner.last_name}
                          </div>
                          {(homeowner.deceased || homeowner.litigator || homeowner.tcpa_blacklisted) && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {homeowner.deceased && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 relative group">
                                  ☠️
                                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                    Deceased - Do not contact
                                  </span>
                                </span>
                              )}
                              {homeowner.litigator && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 relative group">
                                  ⚖️
                                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                    Litigator - High risk for legal action
                                  </span>
                                </span>
                              )}
                              {homeowner.tcpa_blacklisted && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 relative group">
                                  🚫
                                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                    TCPA Blacklisted - Do not text or call
                                  </span>
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-[#9F4C49]">No owner data</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {contact && (
                        <div className="space-y-1">
                          {contact.phone !== 'N/A' && (
                            <div className="flex items-center gap-2">
                              <a href={`tel:${contact.phone}`} className="flex items-center gap-1 text-[#D91D18] hover:underline text-sm">
                                <Phone className="w-3 h-3" />
                                {contact.phone}
                              </a>
                              {contact.allPhones[0]?.activity_score !== null && contact.allPhones[0]?.activity_score !== undefined && (
                                <span className="text-xs font-semibold text-[#000E0D] bg-[#FFF6EE] px-1.5 py-0.5 rounded">
                                  {contact.allPhones[0].activity_score}
                                </span>
                              )}
                            </div>
                          )}
                          {contact.email !== 'N/A' && (
                            <a href={`mailto:${contact.email}`} className="flex items-center gap-1 text-[#D91D18] hover:underline text-sm">
                              <Mail className="w-3 h-3" />
                              {contact.email}
                            </a>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {homeowner && (
                        <button
                          onClick={() => handleContactedToggle(homeowner.id, homeowner.contacted)}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                            homeowner.contacted
                              ? "bg-green-100 text-green-800 hover:bg-green-200"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          )}
                        >
                          {homeowner.contacted ? 'Yes' : 'No'}
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {homeowner && (
                        editingJobCost === homeowner.id ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              value={jobCostValue}
                              onChange={(e) => setJobCostValue(e.target.value)}
                              placeholder="Cost"
                              className="w-24 px-2 py-1 text-sm border border-[#F2E4DE] rounded focus:outline-none focus:ring-2 focus:ring-[#D91D18]"
                              autoFocus
                            />
                            <button
                              onClick={() => handleJobCostSave(homeowner.id)}
                              className="p-1 text-green-600 hover:bg-green-50 rounded"
                              title="Save"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={handleJobCostCancel}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                              title="Cancel"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="text-[#000E0D] font-medium">
                              {homeowner.job_cost ? `$${homeowner.job_cost.toLocaleString()}` : 'Not set'}
                            </span>
                            <button
                              onClick={() => handleJobCostEdit(homeowner.id, homeowner.job_cost)}
                              className="p-1 text-[#9F4C49] hover:bg-[#FFF6EE] rounded"
                              title="Edit"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          </div>
                        )
                      )}
                    </td>
                  </tr>

                  {/* Expanded Row */}
                  {isExpanded && (
                    <tr className={isHighRisk ? "bg-red-100" : "bg-[#FFF6EE]"}>
                      <td colSpan={10} className="px-4 py-4">
                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Property Details */}
                          <div>
                            <h4 className="font-semibold text-[#D91D18] mb-3">Property Details</h4>
                            <dl className="space-y-2 text-sm">
                              <div className="flex">
                                <dt className="font-medium text-[#000E0D] w-32">Unit Number:</dt>
                                <dd className="text-[#9F4C49]">{lead.unit_number || 'N/A'}</dd>
                              </div>
                              <div className="flex">
                                <dt className="font-medium text-[#000E0D] w-32">Year Built:</dt>
                                <dd className="text-[#9F4C49]">{lead.year_built || 'N/A'}</dd>
                              </div>
                              <div className="flex">
                                <dt className="font-medium text-[#000E0D] w-32">Last Sold:</dt>
                                <dd className="text-[#9F4C49]">{formatDate(lead.last_sold_date)}</dd>
                              </div>
                              {lead.url && (
                                <div className="flex">
                                  <dt className="font-medium text-[#000E0D] w-32">Listing URL:</dt>
                                  <dd>
                                    <a
                                      href={lead.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[#D91D18] hover:underline flex items-center gap-1"
                                    >
                                      View Listing <ExternalLink className="w-3 h-3" />
                                    </a>
                                  </dd>
                                </div>
                              )}
                            </dl>
                          </div>

                          {/* Owner Contact Details */}
                          {homeowner && contact && (
                            <div>
                              <h4 className="font-semibold text-[#D91D18] mb-3">All Contact Information</h4>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <dt className="font-medium text-[#000E0D] mb-2 text-sm">Phone Numbers:</dt>
                                  <dd className="space-y-1">
                                    {contact.allPhones.length > 0 ? (
                                      contact.allPhones.map((phone: PhoneNumber, i: number) => (
                                        <div key={i} className="flex items-start gap-2">
                                          <a
                                            href={`tel:${phone.phone_number}`}
                                            className="text-[#D91D18] hover:underline text-sm"
                                          >
                                            {phone.phone_number}
                                          </a>
                                          {phone.activity_score !== null && phone.activity_score !== undefined && (
                                            <span className="text-xs font-semibold text-[#000E0D] bg-[#FFF6EE] px-1.5 py-0.5 rounded border border-[#F2E4DE]">
                                              Score: {phone.activity_score}
                                            </span>
                                          )}
                                          <div className="text-xs text-[#9F4C49]">
                                            {phone.is_valid === false && <span className="text-red-600">Invalid</span>}
                                            {phone.dnc && <span className="text-red-600 ml-1">DNC</span>}
                                          </div>
                                        </div>
                                      ))
                                    ) : (
                                      <span className="text-[#9F4C49] text-sm">No phone numbers</span>
                                    )}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-medium text-[#000E0D] mb-2 text-sm">Email Addresses:</dt>
                                  <dd className="space-y-1">
                                    {contact.allEmails.length > 0 ? (
                                      contact.allEmails.map((email: string, i: number) => (
                                        <a
                                          key={i}
                                          href={`mailto:${email}`}
                                          className="block text-[#D91D18] hover:underline break-all text-sm"
                                        >
                                          {email}
                                        </a>
                                      ))
                                    ) : (
                                      <span className="text-[#9F4C49] text-sm">No email addresses</span>
                                    )}
                                  </dd>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden divide-y divide-[#F2E4DE]">
        {localLeads.map((lead) => {
          const isExpanded = expandedRows.has(lead.redfin_id)
          const homeowner = lead.homeowners[0]
          const contact = homeowner ? getPrimaryContact(homeowner) : null
          const isHighRisk = homeowner && (homeowner.litigator || homeowner.tcpa_blacklisted)

          return (
            <div key={lead.redfin_id} className={cn("p-4", isHighRisk && "bg-red-50")}>
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1 relative group">
                  <h3 className="font-semibold text-[#000E0D]">{lead.address}</h3>
                  <p className="text-sm text-[#9F4C49]">{lead.city}, {lead.state} {lead.zipcode}</p>
                  {lead.property_type && (
                    <span className="absolute bottom-full left-0 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      {lead.property_type}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => toggleRow(lead.redfin_id)}
                  className="p-2 hover:bg-[#D91D18]/10 rounded transition-colors"
                >
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-[#D91D18]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#9F4C49]" />
                  )}
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#9F4C49]">Price:</span>
                  <span className="font-semibold text-[#D91D18]">{formatPrice(lead.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9F4C49]">Status:</span>
                  <span className={cn(
                    "inline-block px-2 py-1 rounded-full text-xs font-medium",
                    lead.status === 'Active' ? "bg-green-100 text-green-800" :
                    lead.status === 'Pending' ? "bg-yellow-100 text-yellow-800" :
                    "bg-gray-100 text-gray-800"
                  )}>
                    {lead.status || 'Unknown'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9F4C49]">Added At:</span>
                  <span className="text-[#000E0D]">{formatDate(lead.created_at)}</span>
                </div>
                {homeowner && (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-[#9F4C49]">Contacted:</span>
                      <button
                        onClick={() => handleContactedToggle(homeowner.id, homeowner.contacted)}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                          homeowner.contacted
                            ? "bg-green-100 text-green-800 hover:bg-green-200"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        )}
                      >
                        {homeowner.contacted ? 'Yes' : 'No'}
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#9F4C49]">Job Cost:</span>
                      {editingJobCost === homeowner.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            value={jobCostValue}
                            onChange={(e) => setJobCostValue(e.target.value)}
                            placeholder="Cost"
                            className="w-24 px-2 py-1 text-sm border border-[#F2E4DE] rounded focus:outline-none focus:ring-2 focus:ring-[#D91D18]"
                            autoFocus
                          />
                          <button
                            onClick={() => handleJobCostSave(homeowner.id)}
                            className="p-1 text-green-600 hover:bg-green-50 rounded"
                            title="Save"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={handleJobCostCancel}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                            title="Cancel"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-[#000E0D] font-medium">
                            {homeowner.job_cost ? `$${homeowner.job_cost.toLocaleString()}` : 'Not set'}
                          </span>
                          <button
                            onClick={() => handleJobCostEdit(homeowner.id, homeowner.job_cost)}
                            className="p-1 text-[#9F4C49] hover:bg-[#FFF6EE] rounded"
                            title="Edit"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
                {homeowner && (
                  <div className="pt-2 border-t border-[#F2E4DE]">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-[#000E0D]">
                        {homeowner.first_name} {homeowner.last_name}
                      </p>
                      {(homeowner.deceased || homeowner.litigator || homeowner.tcpa_blacklisted) && (
                        <div className="flex gap-1">
                          {homeowner.deceased && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 relative group">
                              ☠️
                              <span className="absolute bottom-full right-0 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                Deceased - Do not contact
                              </span>
                            </span>
                          )}
                          {homeowner.litigator && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 relative group">
                              ⚖️
                              <span className="absolute bottom-full right-0 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                Litigator - High risk for legal action
                              </span>
                            </span>
                          )}
                          {homeowner.tcpa_blacklisted && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 relative group">
                              🚫
                              <span className="absolute bottom-full right-0 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                TCPA Blacklisted - Do not text or call
                              </span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    {contact && (
                      <div className="mt-2 space-y-1">
                        {contact.phone !== 'N/A' && (
                          <div className="flex items-center gap-2">
                            <div className="relative group">
                              <a href={`tel:${contact.phone}`} className="flex items-center gap-1 text-[#D91D18]">
                                <Phone className="w-3 h-3" />
                                {contact.phone}
                              </a>
                              {contact.allPhones[0]?.type && (
                                <span className="absolute bottom-full left-0 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                  {contact.allPhones[0].type}
                                </span>
                              )}
                            </div>
                            {contact.allPhones[0]?.activity_score !== null && contact.allPhones[0]?.activity_score !== undefined && (
                              <span className="text-xs font-semibold text-[#000E0D] bg-[#FFF6EE] px-1.5 py-0.5 rounded">
                                {contact.allPhones[0].activity_score}
                              </span>
                            )}
                          </div>
                        )}
                        {contact.email !== 'N/A' && (
                          <a href={`mailto:${contact.email}`} className="flex items-center gap-1 text-[#D91D18]">
                            <Mail className="w-3 h-3" />
                            {contact.email}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-[#F2E4DE] space-y-4">
                  <div>
                    <h4 className="font-semibold text-[#D91D18] mb-2">Property Details</h4>
                    <dl className="space-y-1 text-sm">
                      <div className="flex">
                        <dt className="font-medium text-[#000E0D] w-28">Year Built:</dt>
                        <dd className="text-[#9F4C49]">{lead.year_built || 'N/A'}</dd>
                      </div>
                      <div className="flex">
                        <dt className="font-medium text-[#000E0D] w-28">Last Sold:</dt>
                        <dd className="text-[#9F4C49]">{formatDate(lead.last_sold_date)}</dd>
                      </div>
                      {lead.url && (
                        <div>
                          <a
                            href={lead.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#D91D18] hover:underline flex items-center gap-1"
                          >
                            View Listing <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </dl>
                  </div>

                  {homeowner && contact && (
                    <div>
                      <h4 className="font-semibold text-[#D91D18] mb-2">All Contacts</h4>
                      {contact.allPhones.length > 0 && (
                        <div className="mb-2">
                          <p className="text-xs font-medium text-[#000E0D] mb-1">Phones:</p>
                          {contact.allPhones.map((phone: PhoneNumber, i: number) => (
                            <div key={i} className="mb-1 flex items-center gap-2 flex-wrap">
                              <div className="relative group">
                                <a href={`tel:${phone.phone_number}`} className="text-sm text-[#D91D18]">
                                  {phone.phone_number}
                                </a>
                                {phone.type && (
                                  <span className="absolute bottom-full left-0 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                    {phone.type}
                                  </span>
                                )}
                              </div>
                              {phone.activity_score !== null && phone.activity_score !== undefined && (
                                <span className="text-xs font-semibold text-[#000E0D] bg-[#FFF6EE] px-1.5 py-0.5 rounded border border-[#F2E4DE]">
                                  {phone.activity_score}
                                </span>
                              )}
                              {phone.dnc && <span className="text-xs text-red-600">DNC</span>}
                            </div>
                          ))}
                        </div>
                      )}
                      {contact.allEmails.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-[#000E0D] mb-1">Emails:</p>
                          {contact.allEmails.map((email: string, i: number) => (
                            <a key={i} href={`mailto:${email}`} className="block text-sm text-[#D91D18] break-all">
                              {email}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

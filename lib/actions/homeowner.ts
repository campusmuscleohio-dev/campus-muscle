'use server'

import { db } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth-utils'

export async function updateHomeownerContacted(homeownerId: number, contacted: boolean) {
  const authenticated = await isAuthenticated()
  if (!authenticated) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    await db.homeowner.update({
      where: { id: homeownerId },
      data: { contacted }
    })

    return { success: true }
  } catch (error) {
    console.error('Error updating homeowner contacted status:', error)
    return { success: false, error: 'Failed to update contacted status' }
  }
}

export async function updateHomeownerJobCost(homeownerId: number, jobCost: number | null) {
  const authenticated = await isAuthenticated()
  if (!authenticated) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    await db.homeowner.update({
      where: { id: homeownerId },
      data: { job_cost: jobCost }
    })

    return { success: true }
  } catch (error) {
    console.error('Error updating homeowner job cost:', error)
    return { success: false, error: 'Failed to update job cost' }
  }
}

export async function updateHomeownerPaidOut(homeownerId: number, paidOut: boolean) {
  const authenticated = await isAuthenticated()
  if (!authenticated) {
    return { success: false, error: 'Unauthorized' }
  }

  try {
    await db.homeowner.update({
      where: { id: homeownerId },
      data: { paid_out: paidOut }
    })

    return { success: true }
  } catch (error) {
    console.error('Error updating homeowner paid out status:', error)
    return { success: false, error: 'Failed to update paid out status' }
  }
}

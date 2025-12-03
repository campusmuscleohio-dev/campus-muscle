'use server'

import { db } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function updateHomeownerContacted(homeownerId: number, contacted: boolean) {
  try {
    await db.homeowner.update({
      where: { id: homeownerId },
      data: { contacted }
    })

    revalidatePath('/leads')
    return { success: true }
  } catch (error) {
    console.error('Error updating homeowner contacted status:', error)
    return { success: false, error: 'Failed to update contacted status' }
  }
}

export async function updateHomeownerJobCost(homeownerId: number, jobCost: number | null) {
  try {
    await db.homeowner.update({
      where: { id: homeownerId },
      data: { job_cost: jobCost }
    })

    revalidatePath('/leads')
    return { success: true }
  } catch (error) {
    console.error('Error updating homeowner job cost:', error)
    return { success: false, error: 'Failed to update job cost' }
  }
}

export async function updateHomeownerPaidOut(homeownerId: number, paidOut: boolean) {
  try {
    await db.homeowner.update({
      where: { id: homeownerId },
      data: { paid_out: paidOut }
    })

    revalidatePath('/leads')
    return { success: true }
  } catch (error) {
    console.error('Error updating homeowner paid out status:', error)
    return { success: false, error: 'Failed to update paid out status' }
  }
}

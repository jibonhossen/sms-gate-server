import type { HttpContext } from '@adonisjs/core/http'
import Sim from '#models/sim'
import { DateTime } from 'luxon'

export default class SimsController {
  /**
   * List all SIMs
   */
  async index({ response }: HttpContext) {
    const sims = await Sim.query().orderBy('simNumber', 'asc')
    return response.ok({ data: sims })
  }

  /**
   * Update or create a SIM by simNumber
   */
  async update({ request, params, response }: HttpContext) {
    const simNumber = Number(params.simNumber)
    if (!simNumber || isNaN(simNumber)) {
      return response.badRequest({ message: 'Invalid SIM number' })
    }

    const payload = request.only(['balance', 'expiryDate', 'isActive'])

    // Find or create the SIM
    let sim = await Sim.findBy('simNumber', simNumber)
    if (!sim) {
      sim = new Sim()
      sim.simNumber = simNumber
    }

    if (payload.balance !== undefined) {
      sim.balance = Number(payload.balance)
    }
    
    if (payload.expiryDate !== undefined) {
      if (payload.expiryDate) {
        const parsedDate = new Date(payload.expiryDate)
        if (isNaN(parsedDate.getTime())) {
          return response.badRequest({ message: 'Invalid expiry date. Please use YYYY-MM-DD.' })
        }
        sim.expiryDate = DateTime.fromJSDate(parsedDate)
      } else {
        sim.expiryDate = null as any
      }
    }

    if (payload.isActive !== undefined) {
      sim.isActive = Boolean(payload.isActive)
    }

    await sim.save()

    return response.ok({ message: 'SIM updated successfully', data: sim })
  }
}
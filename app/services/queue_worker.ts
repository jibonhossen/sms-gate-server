import Message from '#models/message'
import SmsService from './sms_service.js'
import logger from '@adonisjs/core/services/logger'
import Sim from '#models/sim'

export default class QueueWorker {
  private static isRunning = false
  private static smsService = new SmsService()
  private static readonly RECHECK_INTERVAL = 5000 // 5 seconds gap as requested

  /**
   * Starts the background worker loop
   */
  public static async start() {
    if (this.isRunning) return
    this.isRunning = true
    logger.info('SMS Queue Worker started')
    this.process()
  }

  /**
   * Main processing loop
   */
  private static async process() {
    while (this.isRunning) {
      try {
        // Find the oldest message that is 'queued'
        const message = await Message.query()
          .where('status', 'queued')
          .preload('user')
          .orderBy('created_at', 'asc')
          .first()

        if (message) {
          await this.handleMessage(message)
          // Mandatory 5s wait after EACH attempt (as per user request)
          await new Promise((resolve) => setTimeout(resolve, this.RECHECK_INTERVAL))
          continue
        }

        // If no 'queued' messages, check for 'pending_balance' that might now have enough balance
        const pendingMessage = await Message.query()
          .where('status', 'pending_balance')
          .preload('user')
          .orderBy('created_at', 'asc')
          .first()

        if (pendingMessage) {
          const user = pendingMessage.user
          if (user.balance >= pendingMessage.cost) {
            // Funds are now available, reserving them
            user.balance -= pendingMessage.cost
            await user.save()
            pendingMessage.status = 'queued'
            await pendingMessage.save()
            // We'll process it in the next iteration of the loop to maintain the 5s gap
          }
        }

        // No messages to process, sleep for a bit before checking again
        await new Promise((resolve) => setTimeout(resolve, 2000))
      } catch (error: any) {
        logger.error(`Error in QueueWorker loop: ${error.message}`)
        await new Promise((resolve) => setTimeout(resolve, 5000))
      }
    }
  }

  /**
   * Logic to send a single message
   */
  private static async handleMessage(message: Message) {
    logger.info(`Processing message to ${message.phoneNumber}`)

    const today = new Date().toISOString().split('T')[0]
    const sim = await Sim.query()
      .where('isActive', true)
      .where('balance', '>', 0)
      .where('expiryDate', '>=', today)
      .orderBy('expiryDate', 'asc')
      .first()

    if (!sim) {
      logger.warn(`No active SIMs with available balance found. SMS to ${message.phoneNumber} is held in queue.`)
      return
    }

    logger.info(`Selected SIM ${sim.simNumber} (balance: ${sim.balance}) for message to ${message.phoneNumber}`)
    const success = await this.smsService.sendToGateway(message, sim.simNumber)

    if (success) {
      sim.balance -= 1
      await sim.save()

      message.status = 'sent'
      logger.info(`Successfully sent SMS to ${message.phoneNumber} via SIM ${sim.simNumber}`)
    } else {
      message.status = 'failed'
      logger.error(`Failed to send SMS to ${message.phoneNumber} via SIM ${sim.simNumber}`)
      // If it failed, maybe we should refund? For now, let's just mark as failed.
    }

    await message.save()
  }

  /**
   * Stops the worker
   */
  public static stop() {
    this.isRunning = false
    logger.info('SMS Queue Worker stopped')
  }
}

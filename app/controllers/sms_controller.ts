import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import Message from '#models/message'
import SmsService from '#services/sms_service'
import { inject } from '@adonisjs/core'

@inject()
export default class SmsController {
  constructor(protected smsService: SmsService) {}

  /**
   * Request to send an SMS
   */
  public async send({ request, response, auth }: HttpContext) {
    const { to, message } = request.only(['to', 'message'])
    const user = auth.user!

    if (!to || !message) {
      return response.badRequest({ message: 'Missing "to" or "message" fields' })
    }

    const result = await this.smsService.queueSms(user.id, to, message)

    return response.ok({
      message: result.message,
      messageId: result.data.id,
      status: result.data.status,
    })
  }

  /**
   * Mock endpoint to add balance
   */
  public async addBalance({ request, response }: HttpContext) {
    const { userId, amount } = request.only(['userId', 'amount'])

    if (!userId || !amount) {
      return response.badRequest({ message: 'Missing "userId" or "amount" fields' })
    }

    const user = await User.findOrFail(userId)
    user.balance += parseFloat(amount)
    await user.save()

    return response.ok({
      message: `Added ${amount} to user ${user.fullName || user.email}`,
      newBalance: user.balance,
    })
  }

  /**
   * Check message status
   */
  public async status({ params, response }: HttpContext) {
    const message = await Message.findOrFail(params.id)
    return response.ok({
      id: message.id,
      status: message.status,
      to: message.phoneNumber,
      text: message.messageText,
    })
  }
}

import env from '#start/env'
import Message from '#models/message'
import User from '#models/user'
import logger from '@adonisjs/core/services/logger'

export default class SmsService {
  /**
   * The SMS Gate API endpoint
   */
  private static readonly API_URL = 'https://api.sms-gate.app/3rdparty/v1/messages'

  /**
   * Sends an SMS to the gateway
   */
  public async sendToGateway(message: Message, simNumber?: number) {
    const username = env.get('SMS_GATE_USERNAME')
    const password = env.get('SMS_GATE_PASSWORD')

    if (!username || !password) {
      throw new Error('SMS Gateway credentials not configured in .env')
    }

    try {
      let phone = message.phoneNumber.trim()
      // Normalize BD numbers to E.164 format
      if (phone.startsWith('01') && phone.length === 11) {
        phone = '+88' + phone
      } else if (phone.startsWith('8801') && phone.length === 13) {
        phone = '+' + phone
      } else if (!phone.startsWith('+')) {
        phone = '+' + phone
      }

      const payload: any = {
        textMessage: { text: message.messageText },
        phoneNumbers: [phone],
      }
      
      if (simNumber) {
        payload.simNumber = simNumber
      }

      const response = await fetch(SmsService.API_URL, {
        method: 'POST',
        headers: {
          'Authorization': 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64'),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorText = await response.text()
        logger.error(`SMS Gate API error: ${response.status} - ${errorText}`)
        return false
      }

      return true
    } catch (error: any) {
      logger.error(`Failed to send SMS to gateway: ${error.message}`)
      return false
    }
  }

  /**
   * Queues an SMS and checks balance
   */
  public async queueSms(userId: number, phoneNumber: string, text: string) {
    const user = await User.findOrFail(userId)
    const cost = 1.00 // Fixed cost per SMS

    // Create the message record
    const message = await Message.create({
      userId: user.id,
      phoneNumber,
      messageText: text,
      cost,
      status: 'queued',
    })

    // Check balance
    if (user.balance < cost) {
      message.status = 'pending_balance'
      await message.save()
      return { success: false, message: 'Insufficient balance', data: message }
    }

    // Deduct balance
    user.balance -= cost
    await user.save()

    return { success: true, message: 'Message queued and funds reserved', data: message }
  }
}

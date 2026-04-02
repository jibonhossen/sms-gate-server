import type { HttpContext } from '@adonisjs/core/http'
import Message from '#models/message'
import User from '#models/user'
import db from '@adonisjs/lucid/services/db'

export default class DashboardController {
  async stats({ auth }: HttpContext) {
    const user = auth.getUserOrFail()

    // Assuming cost implies a sent message if we have a simple model, or count all messages
    const totalMessagesSentResult = await db.from('messages').where('user_id', user.id).count('* as total')
    const totalMessagesSent = totalMessagesSentResult[0].total

    // Count today's messages
    const todayStr = new Date().toISOString().split('T')[0]
    const todayMessagesResult = await db.from('messages')
      .where('user_id', user.id)
      .whereRaw('DATE(created_at) = ?', [todayStr])
      .count('* as total')
    const sentToday = todayMessagesResult[0].total

    // Total sims
    const totalSimsResult = await db.from('sims').count('* as total')
    const totalSims = totalSimsResult[0].total

    // Total SIM balance
    const totalBalanceResult = await db.from('sims').sum('balance as total')
    const totalSimBalance = totalBalanceResult[0].total || 0

    return {
      totalMessagesSent: Number(totalMessagesSent),
      sentToday: Number(sentToday),
      totalSims: Number(totalSims),
      totalSimBalance: Number(totalSimBalance),
      accountBalance: user.balance
    }
  }

  async messages({ request, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const page = request.input('page', 1)
    const limit = request.input('limit', 50)

    const messages = await Message.query()
      .where('userId', user.id)
      .orderBy('createdAt', 'desc')
      .paginate(page, limit)

    return messages
  }

  async apiKeys({ auth }: HttpContext) {
    const user = auth.getUserOrFail()

    // Using query builder to fetch auth_access_tokens
    const tokens = await db.from('auth_access_tokens')
      .where('tokenable_id', user.id)
      .orderBy('created_at', 'desc')

    return tokens.map(token => ({
      id: token.id,
      name: token.name,
      lastUsedAt: token.last_used_at,
      createdAt: token.created_at,
    }))
  }

  async createApiKey({ request, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const name = request.input('name', 'API Key')
    
    // Create a new long-lived token. Provide no expiry for API keys or large expire.
    const token = await User.accessTokens.create(user, ['*'], {
      name: name,
    })

    return {
      message: 'API Key created successfully. Store the token value, it won\'t be shown again.',
      token: token.value!.release(),
    }
  }

  async revokeApiKey({ params, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const tokenId = params.id
    
    await User.accessTokens.delete(user, tokenId)

    return response.ok({ message: 'API Key revoked successfully.' })
  }
}

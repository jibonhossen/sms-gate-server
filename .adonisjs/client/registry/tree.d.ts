/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessToken: {
      store: typeof routes['auth.access_token.store']
      destroy: typeof routes['auth.access_token.destroy']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
  }
  sms: {
    sms: {
      send: typeof routes['sms.sms.send']
      status: typeof routes['sms.sms.status']
    }
    addBalance: typeof routes['sms.add_balance']
  }
  sims: {
    sims: {
      index: typeof routes['sims.sims.index']
      update: typeof routes['sims.sims.update']
    }
  }
  dashboard: {
    dashboard: {
      stats: typeof routes['dashboard.dashboard.stats']
      messages: typeof routes['dashboard.dashboard.messages']
      apiKeys: typeof routes['dashboard.dashboard.api_keys']
      createApiKey: typeof routes['dashboard.dashboard.create_api_key']
      revokeApiKey: typeof routes['dashboard.dashboard.revoke_api_key']
    }
  }
}

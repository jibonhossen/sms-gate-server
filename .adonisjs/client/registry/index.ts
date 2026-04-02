/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [{"old":"/api/v1/auth/signup","type":0,"val":"api","end":""},{"old":"/api/v1/auth/signup","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/signup","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/signup","type":0,"val":"signup","end":""}],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_token.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [{"old":"/api/v1/auth/login","type":0,"val":"api","end":""},{"old":"/api/v1/auth/login","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/login","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.access_token.store']['types'],
  },
  'auth.access_token.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/auth/logout',
    tokens: [{"old":"/api/v1/auth/logout","type":0,"val":"api","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"v1","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"auth","end":""},{"old":"/api/v1/auth/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.access_token.destroy']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [{"old":"/api/v1/account/profile","type":0,"val":"api","end":""},{"old":"/api/v1/account/profile","type":0,"val":"v1","end":""},{"old":"/api/v1/account/profile","type":0,"val":"account","end":""},{"old":"/api/v1/account/profile","type":0,"val":"profile","end":""}],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'sms.sms.send': {
    methods: ["POST"],
    pattern: '/api/v1/sms/send',
    tokens: [{"old":"/api/v1/sms/send","type":0,"val":"api","end":""},{"old":"/api/v1/sms/send","type":0,"val":"v1","end":""},{"old":"/api/v1/sms/send","type":0,"val":"sms","end":""},{"old":"/api/v1/sms/send","type":0,"val":"send","end":""}],
    types: placeholder as Registry['sms.sms.send']['types'],
  },
  'sms.sms.status': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/sms/status/:id',
    tokens: [{"old":"/api/v1/sms/status/:id","type":0,"val":"api","end":""},{"old":"/api/v1/sms/status/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/sms/status/:id","type":0,"val":"sms","end":""},{"old":"/api/v1/sms/status/:id","type":0,"val":"status","end":""},{"old":"/api/v1/sms/status/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['sms.sms.status']['types'],
  },
  'sms.add_balance': {
    methods: ["POST"],
    pattern: '/api/v1/balance/add',
    tokens: [{"old":"/api/v1/balance/add","type":0,"val":"api","end":""},{"old":"/api/v1/balance/add","type":0,"val":"v1","end":""},{"old":"/api/v1/balance/add","type":0,"val":"balance","end":""},{"old":"/api/v1/balance/add","type":0,"val":"add","end":""}],
    types: placeholder as Registry['sms.add_balance']['types'],
  },
  'sims.sims.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/sims',
    tokens: [{"old":"/api/v1/sims","type":0,"val":"api","end":""},{"old":"/api/v1/sims","type":0,"val":"v1","end":""},{"old":"/api/v1/sims","type":0,"val":"sims","end":""}],
    types: placeholder as Registry['sims.sims.index']['types'],
  },
  'sims.sims.update': {
    methods: ["PUT"],
    pattern: '/api/v1/sims/:simNumber',
    tokens: [{"old":"/api/v1/sims/:simNumber","type":0,"val":"api","end":""},{"old":"/api/v1/sims/:simNumber","type":0,"val":"v1","end":""},{"old":"/api/v1/sims/:simNumber","type":0,"val":"sims","end":""},{"old":"/api/v1/sims/:simNumber","type":1,"val":"simNumber","end":""}],
    types: placeholder as Registry['sims.sims.update']['types'],
  },
  'dashboard.dashboard.stats': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/dashboard/stats',
    tokens: [{"old":"/api/v1/dashboard/stats","type":0,"val":"api","end":""},{"old":"/api/v1/dashboard/stats","type":0,"val":"v1","end":""},{"old":"/api/v1/dashboard/stats","type":0,"val":"dashboard","end":""},{"old":"/api/v1/dashboard/stats","type":0,"val":"stats","end":""}],
    types: placeholder as Registry['dashboard.dashboard.stats']['types'],
  },
  'dashboard.dashboard.messages': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/dashboard/messages',
    tokens: [{"old":"/api/v1/dashboard/messages","type":0,"val":"api","end":""},{"old":"/api/v1/dashboard/messages","type":0,"val":"v1","end":""},{"old":"/api/v1/dashboard/messages","type":0,"val":"dashboard","end":""},{"old":"/api/v1/dashboard/messages","type":0,"val":"messages","end":""}],
    types: placeholder as Registry['dashboard.dashboard.messages']['types'],
  },
  'dashboard.dashboard.api_keys': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/dashboard/apikeys',
    tokens: [{"old":"/api/v1/dashboard/apikeys","type":0,"val":"api","end":""},{"old":"/api/v1/dashboard/apikeys","type":0,"val":"v1","end":""},{"old":"/api/v1/dashboard/apikeys","type":0,"val":"dashboard","end":""},{"old":"/api/v1/dashboard/apikeys","type":0,"val":"apikeys","end":""}],
    types: placeholder as Registry['dashboard.dashboard.api_keys']['types'],
  },
  'dashboard.dashboard.create_api_key': {
    methods: ["POST"],
    pattern: '/api/v1/dashboard/apikeys',
    tokens: [{"old":"/api/v1/dashboard/apikeys","type":0,"val":"api","end":""},{"old":"/api/v1/dashboard/apikeys","type":0,"val":"v1","end":""},{"old":"/api/v1/dashboard/apikeys","type":0,"val":"dashboard","end":""},{"old":"/api/v1/dashboard/apikeys","type":0,"val":"apikeys","end":""}],
    types: placeholder as Registry['dashboard.dashboard.create_api_key']['types'],
  },
  'dashboard.dashboard.revoke_api_key': {
    methods: ["DELETE"],
    pattern: '/api/v1/dashboard/apikeys/:id',
    tokens: [{"old":"/api/v1/dashboard/apikeys/:id","type":0,"val":"api","end":""},{"old":"/api/v1/dashboard/apikeys/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/dashboard/apikeys/:id","type":0,"val":"dashboard","end":""},{"old":"/api/v1/dashboard/apikeys/:id","type":0,"val":"apikeys","end":""},{"old":"/api/v1/dashboard/apikeys/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['dashboard.dashboard.revoke_api_key']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}

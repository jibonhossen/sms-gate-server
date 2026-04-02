import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_token.store': { paramsTuple?: []; params?: {} }
    'auth.access_token.destroy': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'sms.sms.send': { paramsTuple?: []; params?: {} }
    'sms.sms.status': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'sms.add_balance': { paramsTuple?: []; params?: {} }
    'sims.sims.index': { paramsTuple?: []; params?: {} }
    'sims.sims.update': { paramsTuple: [ParamValue]; params: {'simNumber': ParamValue} }
    'dashboard.dashboard.stats': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.messages': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.api_keys': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.create_api_key': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.revoke_api_key': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'sms.sms.status': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'sims.sims.index': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.stats': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.messages': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.api_keys': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'sms.sms.status': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'sims.sims.index': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.stats': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.messages': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.api_keys': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_token.store': { paramsTuple?: []; params?: {} }
    'auth.access_token.destroy': { paramsTuple?: []; params?: {} }
    'sms.sms.send': { paramsTuple?: []; params?: {} }
    'sms.add_balance': { paramsTuple?: []; params?: {} }
    'dashboard.dashboard.create_api_key': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'sims.sims.update': { paramsTuple: [ParamValue]; params: {'simNumber': ParamValue} }
  }
  DELETE: {
    'dashboard.dashboard.revoke_api_key': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}
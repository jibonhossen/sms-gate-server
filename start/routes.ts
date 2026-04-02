/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'
const SmsController = () => import('#controllers/sms_controller')

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessToken, 'store'])
        router.post('logout', [controllers.AccessToken, 'destroy']).use(middleware.auth())
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('/profile', [controllers.Profile, 'show'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())

    router
      .group(() => {
        router.post('/send', [SmsController, 'send'])
        router.get('/status/:id', [SmsController, 'status'])
      })
      .prefix('sms')
      .as('sms')
      .use(middleware.auth())

    router.post('/balance/add', [SmsController, 'addBalance'])

    const SimsController = () => import('#controllers/sims_controller')
    router
      .group(() => {
        router.get('/', [SimsController, 'index'])
        router.put('/:simNumber', [SimsController, 'update'])
      })
      .prefix('sims')
      .as('sims')
      .use(middleware.auth())

    const DashboardController = () => import('#controllers/dashboard_controller')
    router
      .group(() => {
        router.get('/stats', [DashboardController, 'stats'])
        router.get('/messages', [DashboardController, 'messages'])
        router.get('/apikeys', [DashboardController, 'apiKeys'])
        router.post('/apikeys', [DashboardController, 'createApiKey'])
        router.delete('/apikeys/:id', [DashboardController, 'revokeApiKey'])
      })
      .prefix('dashboard')
      .as('dashboard')
      .use(middleware.auth())
  })
  .prefix('/api/v1')

import { ApplicationService } from '@adonisjs/core/types'
import QueueWorker from '#services/queue_worker'

export default class QueueProvider {
  constructor(protected app: ApplicationService) {}

  /**
   * The application has been booted
   */
  async boot() {}

  /**
   * The application has been started and is ready to accept HTTP requests
   */
  async start() {
    if (this.app.getEnvironment() === 'web') {
      QueueWorker.start()
    }
  }

  /**
   * The application is about to shutdown
   */
  async shutdown() {}
}

import { database, defineListener, services } from '@sidekick-coder/zenith-kit/server'
import UserRepository from '#server/repositories/UserRepository.ts'

export default defineListener('database:ready', () => {
    services.repositories.register('users', new UserRepository(database))
})

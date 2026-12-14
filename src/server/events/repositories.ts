import { database, defineListener, services } from '@sidekick-coder/zenith-kit/server'
import UserRepository from '#server/repositories/UserRepository.ts'
import UserMetaRepository from '#server/repositories/UserMetaRepository.ts'

export default defineListener('database:ready', () => {
    services.repositories.register('users', new UserRepository(database))
    services.repositories.register('userMetas', new UserMetaRepository(database))
})

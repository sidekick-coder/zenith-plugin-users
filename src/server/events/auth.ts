import { database, defineListener } from '@sidekick-coder/zenith-kit/server'
import UserProvider from '#server/providers/UserProvider.ts'
import UserRepository from '#server/repositories/UserRepository.ts'

export default defineListener('auth:registered', ({ auth }) => {
    auth.users.register(new UserProvider(new UserRepository(database)))
})

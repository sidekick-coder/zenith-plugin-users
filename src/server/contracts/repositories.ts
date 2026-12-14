import type UserRepository from '#server/repositories/UserRepository.ts'
import type UserMetaRepository from '#server/repositories/UserMetaRepository.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface RepositoryContract {
        users: UserRepository
        userMetas: UserMetaRepository
    }
}

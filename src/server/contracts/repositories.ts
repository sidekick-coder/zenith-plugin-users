import type UserRepository from '#server/repositories/UserRepository.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface RepositoryContract {
        users: UserRepository
    }
}

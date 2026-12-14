import { UserProvider as AuthenticationUserProvider } from '@sidekick-coder/zenith-plugin-authentication/server'
import type { UserSchema as AuthenticationUserSchema } from '@sidekick-coder/zenith-plugin-authentication/shared'
import type { UserSchema } from '#shared/schemas/userSchema.ts'
import UserRepository from '#server/repositories/UserRepository.ts'

export default class UserProvider extends AuthenticationUserProvider {
    public id = 'records'
    public description = 'Users stored in the users records table'
    public repository: UserRepository

    constructor(repository: UserRepository) {
        super()
        this.repository = repository
    }

    private serialize(user: UserSchema): AuthenticationUserSchema {
        return {
            id: String(user.id),
            name: user.name ?? undefined,
            email: user.email,
            username: user.username,
            password: user.password,
            verified_at: null,
        }
    }

    public async findById(id: string | number): Promise<AuthenticationUserSchema | null> {
        const user = await this.repository.findById(Number(id))

        return user ? this.serialize(user) : null
    }

    public async findByUsername(username: string): Promise<AuthenticationUserSchema | null> {
        const user = await this.repository.findOne({ username })

        return user ? this.serialize(user) : null
    }

    public async findByEmail(email: string): Promise<AuthenticationUserSchema | null> {
        const user = await this.repository.findOne({ email })

        return user ? this.serialize(user) : null
    }

    public async create(data: Partial<AuthenticationUserSchema>): Promise<AuthenticationUserSchema> {
        const user = await this.repository.create({
            name: data.name,
            username: data.username,
            email: data.email,
            password: data.password,
        })

        return this.serialize(user)
    }

    public async verify(user: AuthenticationUserSchema): Promise<AuthenticationUserSchema> {
        return {
            ...user,
            verified_at: new Date(),
        }
    }

    public async unverify(user: AuthenticationUserSchema): Promise<AuthenticationUserSchema> {
        return {
            ...user,
            verified_at: null,
        }
    }

    public async setPassword(user: AuthenticationUserSchema, newPassword: string): Promise<AuthenticationUserSchema> {
        const record = await this.repository.findByIdOrFail(Number(user.id))

        await this.repository.updateById(record.id, { password: newPassword })

        const updated = await this.repository.findByIdOrFail(record.id)

        return this.serialize(updated)
    }
}

import { DatabaseRepository2, hasher } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { UserSchema } from '#shared/schemas/userSchema.ts'
import User from '#shared/entities/User.ts'

export interface UserRepositoryQueryOptions {
    id?: number | number[]
    search?: string
    email?: string
    username?: string
    deleted?: boolean | null
}

export default class UserRepository extends DatabaseRepository2<
    'users__records',
    'id',
    UserRepositoryQueryOptions,
    User
> {
    public autoCreatedAt = true
    public autoUpdatedAt = true

    constructor(db: UserRepository['db']) {
        super(db, 'users__records', 'id')
    }

    public serialize(row: UserSchema) {
        return new User(row)
    }

    protected async beforeCreate(data: Partial<UserSchema>) {
        if (data.password) {
            data.password = await hasher.hash(data.password)
        }

        return data
    }

    protected async beforeUpdate(data: Partial<UserSchema>) {
        if (data.password) {
            data.password = await hasher.hash(data.password)
        }

        return data
    }

    public query(payload: UserRepositoryQueryOptions = {}) {
        let qb = super.query(payload)
        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            search: v.optional(v.string()),
            email: v.optional(v.string()),
            username: v.optional(v.string()),
            deleted: v.optional(v.nullish(v.boolean()), false),
        }))

        if (options.deleted === false) {
            qb = qb.where('deleted_at', 'is', null)
        }

        if (options.deleted === true) {
            qb = qb.where('deleted_at', 'is not', null)
        }

        if (options.search) {
            qb = qb.where(eb => eb.or([
                eb('name', 'like', `%${options.search}%`),
                eb('username', 'like', `%${options.search}%`),
                eb('email', 'like', `%${options.search}%`),
            ]))
        }

        if (options.email) {
            qb = qb.where('email', '=', options.email)
        }

        if (options.username) {
            qb = qb.where('username', 'like', `%${options.username}%`)
        }

        if (options.id.length) {
            qb = qb.where('id', 'in', options.id)
        }

        return qb
    }

    public async softDeleteById(id: number) {
        await this.updateById(id, { deleted_at: new Date() })
    }
}

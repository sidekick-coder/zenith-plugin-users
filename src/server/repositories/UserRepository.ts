import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export interface UserRepositoryQueryOptions {
    id?: number | number[]
    search?: string
    email?: string
    username?: string
    show_deleted?: boolean
}

export default class UserRepository extends DatabaseRepository2<
    'users__records',
    'id',
    UserRepositoryQueryOptions,
    UserSchema
> {
    public autoCreatedAt = true
    public autoUpdatedAt = true

    constructor(db: UserRepository['db']) {
        super(db, 'users__records', 'id')
    }

    public query(payload: UserRepositoryQueryOptions = {}) {
        let qb = super.query(payload)
        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            search: v.optional(v.string()),
            email: v.optional(v.string()),
            username: v.optional(v.string()),
            show_deleted: v.optional(v.boolean()),
        }))

        if (!options.show_deleted) {
            qb = qb.where('deleted_at', 'is', null)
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

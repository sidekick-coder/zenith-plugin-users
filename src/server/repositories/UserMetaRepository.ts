import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import UserMeta from '#shared/entities/UserMeta.ts'

export interface UserMetaRepositoryQueryOptions {
    id?: number | number[]
    user_id?: number | number[]
    name?: string | string[]
    value?: string | string[]
}

export default class UserMetaRepository extends DatabaseRepository2<
    'users__record_metas',
    'id',
    UserMetaRepositoryQueryOptions,
    UserMeta
> {
    public autoCreatedAt = true
    public autoUpdatedAt = true

    constructor(db: UserMetaRepository['db']) {
        super(db, 'users__record_metas', 'id')
    }

    public query(payload: UserMetaRepositoryQueryOptions = {}) {
        let qb = super.query(payload)
        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            user_id: v.optional(v.extras.array(v.number()), []),
            name: v.optional(v.extras.array(v.string()), []),
            value: v.optional(v.extras.array(v.string()), []),
        }))

        if (options.id.length) {
            qb = qb.where('id', 'in', options.id)
        }

        if (options.user_id.length) {
            qb = qb.where('user_id', 'in', options.user_id)
        }

        if (options.name.length) {
            qb = qb.where('name', 'in', options.name)
        }

        if (options.value.length) {
            qb = qb.where('value', 'in', options.value)
        }

        return qb
    }
}

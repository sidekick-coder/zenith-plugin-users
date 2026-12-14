import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineAuthHandler(async ({ acl, query }) => {
    const payload = validator.validate(query, v => v.intersect([
        v.extras.pagination(),
        v.object({
            search: v.optional(v.string()),
            email: v.optional(v.string()),
            username: v.optional(v.string()),
            deleted: v.optional(v.nullish(v.boolean()), false),
        }),
    ]))

    acl.authorize('list', 'User', payload)

    const pagination = await repositories.users.paginate(payload)

    return pagination
})

import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineAuthHandler(async ({ acl, params, query }) => {
    const userId = validator.validate(params.userId, v => v.extras.number())
    const user = await repositories.users.findByIdOrFail(userId)

    acl.authorize('read', 'User', user)

    const payload = validator.validate(query, v => v.intersect([
        v.extras.pagination(),
        v.object({
            name: v.optional(v.string()),
            value: v.optional(v.string()),
        }),
    ]))

    return repositories.userMetas.paginate({
        ...payload,
        user_id: userId,
        orderBy: 'created_at',
        orderDirection: 'desc',
    })
})

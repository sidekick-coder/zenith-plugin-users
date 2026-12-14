import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineAuthHandler(async ({ acl, params }) => {
    const userId = validator.validate(params.userId, v => v.extras.number())
    const id = validator.validate(params.id, v => v.extras.number())
    const user = await repositories.users.findByIdOrFail(userId)

    acl.authorize('read', 'User', user)

    return repositories.userMetas.findOneOrFail({
        id,
        user_id: userId,
    })
})

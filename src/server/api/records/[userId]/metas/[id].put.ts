import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { userMetaSchema } from '#shared/schemas/userMetaSchema.ts'

export default defineAuthHandler(async ({ acl, body, params }) => {
    const userId = validator.validate(params.userId, v => v.extras.number())
    const id = validator.validate(params.id, v => v.extras.number())
    const user = await repositories.users.findByIdOrFail(userId)

    acl.authorize('update', 'User', user)

    const meta = await repositories.userMetas.findOneOrFail({
        id,
        user_id: userId,
    })
    const payload = validator.validate(body, userMetaSchema.update)

    await repositories.userMetas.updateById(meta.id, payload)

    return repositories.userMetas.findByIdOrFail(meta.id)
})

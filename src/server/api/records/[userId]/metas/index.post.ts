import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { userMetaSchema } from '#shared/schemas/userMetaSchema.ts'

export default defineAuthHandler(async ({ acl, body, params }) => {
    const userId = validator.validate(params.userId, v => v.extras.number())
    const user = await repositories.users.findByIdOrFail(userId)

    acl.authorize('update', 'User', user)

    const payload = validator.validate(body, userMetaSchema.create)
    const existing = await repositories.userMetas.findOne({
        user_id: userId,
        name: payload.name,
    })

    if (existing) {
        await repositories.userMetas.updateById(existing.id, { value: payload.value })

        return repositories.userMetas.findByIdOrFail(existing.id)
    }

    return repositories.userMetas.create({
        user_id: userId,
        name: payload.name,
        value: payload.value,
    })
})

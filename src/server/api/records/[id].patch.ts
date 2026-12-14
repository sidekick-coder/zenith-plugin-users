import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { userSchema } from '#shared/schemas/userSchema.ts'

export default defineAuthHandler(async ({ acl, body, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const payload = validator.validate(body, userSchema.update)
    const currentUser = await repositories.users.findByIdOrFail(id)

    acl.authorize('update', 'User', currentUser)

    await repositories.users.updateById(id, payload)

    return repositories.users.findByIdOrFail(id)
})

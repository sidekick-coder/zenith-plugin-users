import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineAuthHandler(async ({ acl, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const user = await repositories.users.findByIdOrFail(id)

    acl.authorize('delete', 'User', user)

    await repositories.users.softDeleteById(id)

    return { success: true }
})

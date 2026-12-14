import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { userSchema } from '#shared/schemas/userSchema.ts'

export default defineAuthHandler(async ({ acl, body }) => {
    const payload = validator.validate(body, userSchema.create)

    acl.authorize('create', 'User', payload)

    return repositories.users.create({
        name: payload.name,
        username: payload.username,
        email: payload.email,
        password: payload.password,
    })
})

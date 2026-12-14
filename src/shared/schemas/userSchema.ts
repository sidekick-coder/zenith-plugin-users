import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface UserSchema extends ValidatorOutput<typeof userSchema> { }
export interface UserSchemaInput extends ValidatorInput<typeof userSchema> { }

export function userSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        name: v.nullish(v.string()),
        username: v.string(),
        email: v.string(),
        password: v.string(),
        created_at: v.string(),
        updated_at: v.string(),
        deleted_at: v.nullish(v.union([v.string(), v.date()])),
    }))
}

userSchema.create = validator.create(v => v.object({
    name: v.nullish(v.string()),
    username: v.string(),
    email: v.string(),
    password: v.string(),
}))

userSchema.update = validator.create(v => v.partial(userSchema.create))

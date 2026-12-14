import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface UserMetaSchema extends ValidatorOutput<typeof userMetaSchema> { }
export interface UserMetaSchemaInput extends ValidatorInput<typeof userMetaSchema> { }

export function userMetaSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        user_id: v.number(),
        name: v.string(),
        value: v.nullish(v.string()),
        created_at: v.string(),
        updated_at: v.string(),
        deleted_at: v.nullish(v.union([v.string(), v.date()])),
    }))
}

userMetaSchema.create = validator.create(v => v.object({
    name: v.string(),
    value: v.nullish(v.string()),
}))

userMetaSchema.update = validator.create(v => v.partial(userMetaSchema.create))

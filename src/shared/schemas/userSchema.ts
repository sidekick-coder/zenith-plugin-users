import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface UserSchema extends ValidatorOutput<typeof userSchema> { }
export interface UserSchemaInput extends ValidatorInput<typeof userSchema> { }
export interface UserCreateSchema extends ValidatorInput<typeof userSchema.create> { }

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

userSchema.create = () => validator.create(v => v.pipe(
    v.object({
        name: v.nullish(v.string()),
        username: v.string(),
        email: v.pipe(v.string(), v.email()),
        password: v.pipe(v.string(), v.nonEmpty(), v.minLength(8)),
        password_confirmation: v.pipe(v.string(), v.nonEmpty('Confirm your password')),
    }),
    v.forward(
        v.partialCheck(
            [['password'], ['password_confirmation']],
            input => input.password === input.password_confirmation,
            'Passwords do not match',
        ),
        ['password_confirmation'],
    ),
))

userSchema.update = validator.create(v => v.partial(v.omit(userSchema(), ['id', 'created_at', 'updated_at', 'deleted_at'])))

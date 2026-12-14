import { BaseEntity } from '@sidekick-coder/zenith-kit/shared'
import { omit } from 'lodash-es'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export default interface User extends UserSchema {}
export default class User extends BaseEntity<UserSchema> {
    public serialize(): Omit<UserSchema, 'password'> {
        const serialized = super.serialize()

        serialized.verified_at = $dt(serialized.verified_at)

        return omit(serialized, ['password']) as Omit<UserSchema, 'password'>
    }
}



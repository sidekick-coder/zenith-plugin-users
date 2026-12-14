import type { UserMetaSchema } from '#shared/schemas/userMetaSchema.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface DatabaseContract {
        users__records: UserSchema
        users__record_metas: UserMetaSchema
    }
}

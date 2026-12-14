import { BaseEntity } from '@sidekick-coder/zenith-kit/shared'
import type { UserMetaSchema } from '#shared/schemas/userMetaSchema.ts'

export default interface UserMeta extends UserMetaSchema { }
export default class UserMeta extends BaseEntity<UserMetaSchema> { }

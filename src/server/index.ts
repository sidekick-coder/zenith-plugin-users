import path from 'node:path'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'
import { emmitter } from '@sidekick-coder/zenith-kit/server'

export default definePlugin(async () => {
    await emmitter.addSource({
        id: 'authentication',
        directory: path.resolve(import.meta.dirname, 'events'),
    })
})


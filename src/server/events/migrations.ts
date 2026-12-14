import path from 'node:path'
import { defineListener } from '@sidekick-coder/zenith-kit/server'

export default defineListener('migrator:registered', async ({ migrator }) => {
    migrator.addSource({
        id: 'users',
        directory: path.resolve(import.meta.dirname, '..', 'migrations'),
    })
})

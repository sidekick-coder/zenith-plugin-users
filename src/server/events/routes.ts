// import path from 'node:path'
import { defineListener } from '@sidekick-coder/zenith-kit/server'

export default defineListener('router:registered', ({ router }) => {
    // router.addSource({
    //     id: 'starter',
    //     prefix: '/api/starter',
    //     directory: path.resolve(import.meta.dirname, '../api'),
    // })
})

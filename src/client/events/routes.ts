import { guard, defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('router:registered', ({ router }) => {
    // router.addSource({
    //     files: import.meta.glob('../pages/**/*.vue'),
    //     exclude: ['admin'],
    //     strip: ['pages'],
    //     prefix: '/my-prefix',
    //     layout: 'admin',
    //     guard: guard('auth:required'),
    // })
})

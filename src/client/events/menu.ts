import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('menu:registered', ({ menu }) => {
    // menu.add({
    //     label: 'Starter',
    //     icon: 'user-plus',
    //     group: $t('starter'),
    //     layout: 'admin',
    //     to: '/starter',
    // })
})

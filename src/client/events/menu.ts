import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('menu:registered', ({ menu }) => {
    menu.add({
        label: $t('users'),
        icon: 'users',
        group: $t('users'),
        layout: 'admin',
        to: '/admin/users/records',
    })
})

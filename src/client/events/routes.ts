import { guard, defineListener } from '@sidekick-coder/zenith-kit/client'
import { h } from 'vue'
import { ZShadowRender } from '@sidekick-coder/zenith-kit/components'
import css from '#client/assets/styles.css?url'

function pages(files: Record<string, any>) {
    const result: Record<string, any> = {}
    const props = {
        link: {
            id: 'users',
            rel: 'stylesheet',
            href: css
        }

    }

    for (const [path, mod] of Object.entries(files)) {
        result[path] = h(ZShadowRender, props, { default: () => h(mod.default) })
    }

    return result
}

export default defineListener('router:registered', ({ router }) => {
    router.addSource({
        files: pages(import.meta.glob('../pages/admin/**/*.vue', { eager: true, })),
        strip: ['pages', 'admin'],
        prefix: '/admin',
        layout: 'admin',
        guard: guard('auth:required'),
    })
})

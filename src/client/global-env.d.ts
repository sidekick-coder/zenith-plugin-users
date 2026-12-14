import type { tryCatch } from '#shared/index.ts'

export { }

declare global {
    var __CONFIG__: any | undefined
    var __CONTAINER__: Record<string, any> | undefined
    var __STATE__: Record<string, any> | undefined

    var $t: (key: string, ...args: any[]) => string
    var $dt: (value: any, options?: any) => string
    var $d: (value: any, options?: any) => string
    var $try: typeof tryCatch
}

declare module 'vue' {
    interface ComponentCustomProperties {
        $t(key: string, ...args: any[]): string;
        $dt(value: any, options?: any): string;
        $d(value: any, options?: any): string;
        $try: typeof tryCatch;
    }
}




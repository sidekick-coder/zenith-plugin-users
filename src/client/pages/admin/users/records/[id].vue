<script setup lang="ts">
import { defineAsyncComponent, onMounted, ref, shallowRef } from 'vue'
import { fetcher, layout, toast, useRoute, useRouteQuery, useRouter } from '@sidekick-coder/zenith-kit/client'
import { Card, Tabs, TabsContent, TabsList, TabsTrigger } from '@sidekick-coder/zenith-kit/components'
import type { UserSchema } from '#shared/schemas/userSchema.ts'
import UserDetailsForm from '#client/components/UserDetailsForm.vue'
import UserMetas from '#client/components/UserMetas.vue'
import UserPasswordResetForm from '#client/components/UserPasswordResetForm.vue'

const route = useRoute()
const router = useRouter()
const user = ref<UserSchema>()
const loading = ref(false)
const tab = useRouteQuery('tab', 'metas')

const tabs = shallowRef([
    {
        id: 'metas',
        label: $t('Metas'),
        component: defineAsyncComponent(() => import('#client/components/UserMetas.vue')),
    },
    {
        id: 'password',
        label: $t('Password'),
        component: defineAsyncComponent(() => import('#client/components/UserPasswordResetForm.vue')),
    },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<UserSchema>(
        `/api/users/records/${route.params.id}`,
    )

    if (error) {
        toast.error($t('Failed to load user details.'))
        await router.replace('/admin/users/records')
        return
    }

    user.value = response

    layout.setOptions({
        breadcrumbs: [
            {
                label: $t('Users'),
                to: '/admin/users/records' 
            },
            { label: response.name || response.username },
        ],
    })

    loading.value = false
}

onMounted(load)
</script>

<template>
    <div
        v-if="user"
        class="flex gap-6"
    >
        <UserDetailsForm
            v-model="user"
            class="flex-1 max-w-lg"
        />

        <Tabs
            v-model="tab"
            class="flex-1"
        >
            <TabsList>
                <TabsTrigger 
                    v-for="t in tabs"
                    :key="t.id"
                    :value="t.id"
                >
                    {{ t.label }}
                </TabsTrigger>
            </TabsList>

            <TabsContent
                v-for="t in tabs"
                :key="t.id"
                :value="t.id"
            >
                <component
                    :is="t.component"
                    :user="user"
                />
            </TabsContent>
        </Tabs>
    </div>
    <Card
        v-else-if="loading"
        class="p-6 text-sm text-muted-foreground"
    >
        {{ $t('Loading...') }}
    </Card>
</template>

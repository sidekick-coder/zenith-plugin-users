<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable, DialogForm, Icon, ZAlertButton as AlertButton, ZButton as Button } from '@sidekick-coder/zenith-kit/components'
import { sleep } from '@sidekick-coder/zenith-kit/shared'
import type { UserMetaSchema } from '#shared/schemas/userMetaSchema.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

const props = defineProps<{
    user: UserSchema
}>()

const items = ref<UserMetaSchema[]>([])
const total = ref(0)
const loading = ref(false)
const deletingItems = ref<number[]>([])

const fields = defineFormFields({
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
    value: {
        component: 'textarea',
        label: $t('Value'),
    },
})

const columns = defineColumns<UserMetaSchema>([
    {
        id: 'name',
        label: $t('Name'),
        field: 'name'
    },
    {
        id: 'value',
        label: $t('Value'),
        field: 'value'
    },
    { id: 'actions' },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<{ items: UserMetaSchema[], total: number }>(
        `/api/users/records/${props.user.id}/metas`,
        { query: { limit: 100 } },
    )

    if (!error) {
        items.value = response.items
        total.value = response.total
    }

    await sleep(500)

    loading.value = false
}

async function save(data: Partial<UserMetaSchema>) {
    const [error] = await fetcher.try(`/api/users/records/${props.user.id}/metas`, {
        method: 'POST',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function update(id: number, data: Partial<UserMetaSchema>) {
    const [error] = await fetcher.try(`/api/users/records/${props.user.id}/metas/${id}`, {
        method: 'PUT',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function destroy(id: number) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/users/records/${props.user.id}/metas/${id}`, { method: 'DELETE', })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

onMounted(load)
</script>

<template>
    <Card>
        <CardHeader class="flex">
            <div class="flex-1">
                <CardTitle>{{ $t('Metas') }}</CardTitle>
                <CardDescription>
                    {{ $t('Key-value data associated with this user record.') }}
                </CardDescription>
            </div>
            <div class="flex items-center gap-2">
                <Button
                    variant="outline"
                    @click="load"
                >
                    <Icon
                        name="RefreshCw"
                        :class="{ 'animate-spin': loading }"
                    />
                </Button>

                <DialogForm
                    :fields="fields"
                    :title="$t('Add new meta')"
                    :description="$t('Add key-value data to this user record.')"
                    :handle="save"
                >
                    <Button>{{ $t('Add new') }}</Button>
                </DialogForm>
            </div>
        </CardHeader>
        <CardContent>
            <DataTable
                v-model:rows="items"
                v-model:total="total"
                v-model:loading="loading"
                :columns="columns"
                hide-pagination
            >
                <template #row-actions="{ row }">
                    <div class="flex items-center justify-end gap-2">
                        <DialogForm
                            :fields="{ value: fields.value }"
                            :title="$t('Edit meta')"
                            :description="$t('Update the meta value.')"
                            :values="row"
                            :handle="(data) => update(row.id, data)"
                        >
                            <Button
                                variant="ghost"
                                size="icon"
                            >
                                <Icon name="Edit" />
                            </Button>
                        </DialogForm>
                        <AlertButton
                            variant="ghost"
                            size="icon"
                            :loading="deletingItems.includes(row.id)"
                            @confirm="destroy(row.id)"
                        >
                            <Icon name="Trash2" />
                        </AlertButton>
                    </div>
                </template>
            </DataTable>
        </CardContent>
    </Card>
</template>

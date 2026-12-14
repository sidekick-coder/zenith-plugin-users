<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { DataTable, DialogForm, Icon, PageSubtitle, PageTitle, ZAlertButton as AlertButton, ZButton as Button, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { userSchema } from '#shared/schemas/userSchema.ts'
import type { UserCreateSchema, UserSchema } from '#shared/schemas/userSchema.ts'

const items = ref<UserSchema[]>([])
const total = ref(0)
const loading = ref(false)
const deletingItems = ref<number[]>([])

const fields = defineFormFields({
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
    username: {
        component: 'text-field',
        label: $t('Username'),
    },
    email: {
        component: 'text-field',
        label: $t('Email'),
    },
    password: {
        component: 'text-field',
        label: $t('Password'),
        type: 'password',
    },
    password_confirmation: {
        component: 'text-field',
        label: $t('Confirm password'),
        type: 'password',
    },
})

const columns = defineColumns<UserSchema>([
    {
        id: 'id',
        label: $t('ID'),
        field: 'id' 
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name' 
    },
    {
        id: 'username',
        label: $t('Username'),
        field: 'username' 
    },
    {
        id: 'email',
        label: $t('Email'),
        field: 'email' 
    },
    { id: 'actions' },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<{ items: UserSchema[], total: number }>(
        '/api/users/records',
        { query: { limit: 100 } }
    )

    if (!error) {
        items.value = response.items
        total.value = response.total
    }

    loading.value = false
}

async function create(data: UserCreateSchema) {
    const [error] = await fetcher.try('/api/users/records', {
        method: 'POST',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function update(id: number, data: Partial<UserSchema>) {
    if (!data.password) {
        delete data.password
    }

    const [error] = await fetcher.try(`/api/users/records/${id}`, {
        method: 'PATCH',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function destroy(id: number) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/users/records/${id}`, { method: 'DELETE' })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

onMounted(load)
</script>

<template>
    <div class="mb-6 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Users') }}</PageTitle>
            <PageSubtitle>{{ $t('Manage users') }}</PageSubtitle>
        </div>
        <DialogForm
            :fields="fields"
            :schema="userSchema.create()"
            :title="$t('Add new user')"
            :description="$t('Create a user account')"
            :handle="create"
        >
            <Button>
                {{ $t('Add new') }}
            </Button>
        </DialogForm>
    </div>

    <DataTable
        v-model:rows="items"
        v-model:total="total"
        v-model:loading="loading"
        :columns="columns"
        hide-pagination
    >
        <template #row-actions="{ row }">
            <div class="flex items-center justify-end gap-2">
                <ZBtn
                    variant="ghost"
                    size="icon"
                    :to="`/admin/users/records/${row.id}`"
                >
                    <Icon name="Eye" />
                </ZBtn>
                <DialogForm
                    :title="$t('Edit user')"
                    :description="$t('Update user')"
                    :values="row"
                    :handle="(data) => update(row.id, data)"
                    :fields="{
                        name: fields.name,
                        username: fields.username,
                        email: fields.email,
                    }"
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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { fetcher, toast } from '@sidekick-coder/zenith-kit/client'
import { useForm } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormTextField, ZButton } from '@sidekick-coder/zenith-kit/components'
import { userSchema  } from '#shared/schemas/userSchema.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

const user = defineModel<UserSchema>({
    type: Object,
    required: true,
})

const saving = ref(false)

const { handleSubmit, setValues } = useForm(userSchema.update, { initialValues: user.value, })

const submit = handleSubmit(async (data) => {
    saving.value = true

    const [error, response] = await fetcher.try<UserSchema>(
        `/api/users/records/${user.value.id}`,
        {
            method: 'PATCH',
            data 
        },
    )

    saving.value = false

    if (error) {
        toast.error($t('Failed to update user.'))
        return
    }

    user.value = response
    setValues(response)
    toast.success($t('Updated successfully.'))
})
</script>

<template>
    <form @submit.prevent="submit">
        <Card>
            <CardHeader>
                <CardTitle>{{ $t('User details') }}</CardTitle>
                <CardDescription>
                    {{ $t('Edit the user name, username, and email.') }}
                </CardDescription>
            </CardHeader>
            <CardContent class="flex flex-col gap-4">
                <FormTextField
                    name="name"
                    :label="$t('Name')"
                />
                <FormTextField
                    name="username"
                    :label="$t('Username')"
                />
                <FormTextField
                    name="email"
                    :label="$t('Email')"
                />
            </CardContent>
            <CardFooter class="justify-end">
                <ZButton
                    type="submit"
                    :loading="saving"
                >
                    {{ $t('Update') }}
                </ZButton>
            </CardFooter>
        </Card>
    </form>
</template>

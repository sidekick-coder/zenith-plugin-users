<script setup lang="ts">
import { ref } from 'vue'
import * as v from 'valibot'
import { fetcher, toast } from '@sidekick-coder/zenith-kit/client'
import { useForm } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormTextField, ZButton } from '@sidekick-coder/zenith-kit/components'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

const props = defineProps<{
    user: UserSchema
}>()

const saving = ref(false)

const schema = v.pipe(
    v.object({
        password: v.pipe(v.string(), v.minLength(6, $t('Password must be at least 6 characters'))),
        confirmation: v.pipe(v.string(), v.minLength(6, $t('Password confirmation is required'))),
    }),
    v.forward(
        v.partialCheck(
            [['password'], ['confirmation']],
            input => input.password === input.confirmation,
            $t('Passwords do not match'),
        ),
        ['confirmation'],
    ),
)

const { handleSubmit, resetForm } = useForm(schema, { name: 'user-password', })

const submit = handleSubmit(async (data) => {
    saving.value = true

    const [error] = await fetcher.try(
        `/api/users/records/${props.user.id}`,
        {
            method: 'PATCH',
            data: { password: data.password } 
        },
    )

    saving.value = false

    if (error) {
        toast.error($t('Failed to reset password.'))
        return
    }

    resetForm()
    toast.success($t('Password reset successfully.'))
})
</script>

<template>
    <form @submit.prevent="submit">
        <Card>
            <CardHeader>
                <CardTitle>{{ $t('Reset password') }}</CardTitle>
                <CardDescription>
                    {{ $t('Set a new password for this user account.') }}
                </CardDescription>
            </CardHeader>
            <CardContent class="flex flex-col gap-4">
                <FormTextField
                    name="password"
                    :label="$t('New password')"
                    type="password"
                />
                <FormTextField
                    name="confirmation"
                    :label="$t('Confirm password')"
                    type="password"
                />
            </CardContent>
            <CardFooter class="justify-end">
                <ZButton
                    type="submit"
                    :loading="saving"
                >
                    {{ $t('Reset password') }}
                </ZButton>
            </CardFooter>
        </Card>
    </form>
</template>

<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@sidekick-coder/zenith-kit/components'
</script>

<template>
    <Card>
        <CardHeader>
            <CardTitle>{{ $t('Metas') }}</CardTitle>
            <CardDescription>
                {{ $t('Key-value data associated with this user record.') }}
            </CardDescription>
        </CardHeader>
        <CardContent>
            <p class="text-sm text-muted-foreground">
                {{ $t('Record metas are available through the record_metas table.') }}
            </p>
        </CardContent>
    </Card>
</template>

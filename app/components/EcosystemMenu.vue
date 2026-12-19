<script setup lang="ts">
const { docs } = useAppConfig()
const emit = defineEmits<{ navigate: [] }>()
const current = useRuntimeConfig().public.github.releaseRepositories
const { data: packages, status, refresh } = useEcosystem()
const groups = computed(() => {
    const byLabel = new Map<string, typeof packages.value>()
    for (const pkg of [...packages.value].sort((a, b) => a.order - b.order)) {
        const items = byLabel.get(pkg.group) ?? []
        items.push(pkg)
        byLabel.set(pkg.group, items)
    }
    return byLabel
})
</script>

<template>
    <nav aria-label="Package ecosystem">
        <p
            v-if="!packages.length"
            role="status"
            class="p-4 text-muted"
        >
            <template v-if="status === 'error'">
                The package catalogue is temporarily unavailable.
                <UButton
                    variant="link"
                    @click="refresh()"
                >
                    Retry
                </UButton>
            </template>
            <template v-else-if="status === 'success'">
                No packages to display.
            </template>
            <template v-else>
                Loading packages…
            </template>
        </p>
        <div
            v-else
            class="grid gap-5 lg:grid-cols-3 lg:p-5"
        >
            <section
                v-for="[label, items] in groups"
                :key="label"
            >
                <h2 class="mb-2 px-2 text-sm font-semibold text-toned">
                    {{ label }}
                </h2>
                <NuxtLink
                    v-for="pkg in items"
                    :key="pkg.name"
                    :to="pkg.to"
                    class="flex items-center gap-3 rounded-lg p-2 lg:py-3 hover:bg-muted focus-visible:outline-primary group"
                    @click="emit('navigate')"
                >
                    <img
                        :src="pkg.image"
                        alt=""
                        width="48"
                        height="42"
                        class="rounded-md object-cover size-11 shrink-0"
                    >
                    <span class="min-w-0">
                        <span class="block text-sm font-semibold text-highlighted group-hover:text-primary wrap-anywhere">{{ pkg.name }}
                            <UIcon
                                v-if="current.includes(pkg.repository)"
                                name="i-lucide-book-open"
                                class="inline-block size-3.5 ms-1 text-primary"
                                aria-label="In these docs"
                            />
                        </span>
                        <span class="block text-xs text-muted mt-1">{{ pkg.summary }}</span>
                    </span>
                </NuxtLink>
            </section>
        </div>
        <div class="flex flex-wrap justify-between items-center gap-2 border-t border-default mt-4 pt-3 lg:mt-0 lg:bg-muted lg:px-6 lg:py-3">
            <UButton
                v-if="packages.length"
                to="/ecosystem"
                variant="link"
                trailing-icon="i-lucide-arrow-right"
                @click="emit('navigate')"
            >
                View all {{ packages.length }} packages
            </UButton>
            <UButton
                :to="docs.author.site"
                color="neutral"
                variant="link"
                trailing-icon="i-lucide-arrow-up-right"
                @click="emit('navigate')"
            >
                {{ docs.author.name }}
            </UButton>
        </div>
    </nav>
</template>

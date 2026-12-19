export const ecosystemFilters = [
    { id: 'all', label: 'All packages', to: '/ecosystem' },
    { id: 'laravel', label: 'Laravel', to: '/ecosystem?framework=laravel' },
    { id: 'nuxt', label: 'Nuxt & Vue', to: '/ecosystem?framework=nuxt' }
]

export function useEcosystem() {
    return useFetch('/api/oss-catalog', { key: 'oss-catalog', retry: 0, default: () => [] })
}

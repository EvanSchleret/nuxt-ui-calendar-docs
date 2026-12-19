import { parseEcosystem } from '../utils/parseEcosystem'

export default defineCachedEventHandler(async (event) => {
    const { portfolio } = useRuntimeConfig(event).public.github
    if (!portfolio) return []

    try {
        const url = new URL('oss-catalog', portfolio)
        const catalog = await $fetch<unknown>(url.href, { timeout: 2500, retry: 0 })
        return parseEcosystem(catalog, url.origin)
    } catch {
        throw createError({ statusCode: 503, statusMessage: 'Package catalogue unavailable' })
    }
}, { maxAge: 900, swr: true, getKey: () => 'oss-catalog-v1' })

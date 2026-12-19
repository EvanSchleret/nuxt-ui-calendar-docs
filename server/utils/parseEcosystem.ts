import { z } from 'zod'

const catalogSchema = z.array(z.object({
    fullName: z.string().regex(/^[\w.-]+\/[\w.-]+$/),
    name: z.string().min(1),
    ecosystem: z.object({
        group: z.string().min(1),
        order: z.number().int(),
        framework: z.enum(['nuxt', 'laravel']),
        summary: z.string().min(1),
        description: z.string().min(1),
        image: z.string().regex(/^\/img\/packages\/[\w-]+\.svg$/),
        docs: z.url({ protocol: /^https$/ }).optional()
    }).nullable()
}))

export function parseEcosystem(input: unknown, origin: string) {
    return catalogSchema.parse(input).flatMap(({ fullName, name, ecosystem }) => {
        if (!ecosystem) return []
        const github = 'https://github.com/' + fullName
        return [{
            ...ecosystem,
            name,
            repository: fullName,
            github,
            image: new URL(ecosystem.image, origin).href,
            to: ecosystem.docs ?? github
        }]
    })
}

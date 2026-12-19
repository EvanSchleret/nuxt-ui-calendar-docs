export const docs = {
    name: 'Nuxt UI Calendar',
    slug: 'nuxt-ui-calendar',
    url: 'https://nuxt-ui-calendar.evanschleret.ch',
    description: 'Add an editable event calendar to your Nuxt app with day, week, month and year views.',
    logo: '/mark.svg',
    source: 'EvanSchleret/nuxt-ui-calendar-docs',
    branch: 'main',
    repositories: ['EvanSchleret/nuxt-ui-calendar'] as string[],
    author: {
        name: 'Evan Schleret',
        site: 'https://evanschleret.ch',
        github: 'https://github.com/EvanSchleret'
    },
    ecosystem: true,
    portfolio: 'https://evanschleret.ch/api/oss-packages',
    packages: [
        {
            name: 'Install the module',
            icon: 'i-lucide-package',
            description: 'Add the calendar to an existing Nuxt 4 app with Nuxt UI 4.',
            command: 'bun add @evanschleret/nuxt-ui-calendar@2.2.0',
            to: '/docs/getting-started'
        },
        {
            name: 'Preview your calendar',
            icon: 'i-lucide-calendar-days',
            description: 'Start Nuxt after adding your first event to CalendarApp.',
            command: 'bun run dev',
            to: '/docs/getting-started#check-the-result'
        }
    ],
    guides: [
        { label: 'Configure the calendar', icon: 'i-lucide-settings', to: '/docs/getting-started/configuration', text: 'Choose a locale, a starting view and navigation controls.' },
        { label: 'Organize events', icon: 'i-lucide-calendar-range', to: '/docs/guides/events', text: 'Set event times and filter calendars with a sidebar.' },
        { label: 'Save changes', icon: 'i-lucide-cloud-upload', to: '/docs/guides/persistence', text: 'Connect an API and handle offline edits.' },
        { label: 'API reference', icon: 'i-lucide-code', to: '/docs/guides/api', text: 'Look up props, slots, emitted events and controller methods.' }
    ]
}

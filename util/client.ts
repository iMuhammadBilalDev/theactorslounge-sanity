import { createClient } from '@sanity/client'

export const client = createClient({
	projectId: 'shqlxfqc',
	dataset: 'production',
	apiVersion: '2024-05-01',
	useCdn: process.env.NODE_ENV !== 'development',
	stega: {
		enabled: false,
		studioUrl:
			process.env.NODE_ENV === 'development'
				? 'http://localhost:3333'
				: process.env.SANITY_STUDIO_URL,
	},
})

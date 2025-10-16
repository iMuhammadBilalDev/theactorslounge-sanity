import { defineField, defineType } from 'sanity'

export const vacancy = defineType({
	name: 'vacancy',
	title: 'Vacancy',
	type: 'document',
	fields: [
		defineField({
			name: 'role',
			title: 'Role',
			type: 'string',
		}),
		defineField({
			name: 'type',
			title: 'Type',
			type: 'string',
		}),
		defineField({
			name: 'terms',
			title: 'Terms',
			type: 'text',
		}),
		defineField({
			name: 'venues',
			title: 'Venue(s)',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'venue' } }],
		}),
	],
})

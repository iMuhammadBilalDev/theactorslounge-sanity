import { defineField, defineType } from 'sanity'

export const faqTag = defineType({
	name: 'faqTag',
	title: 'FAQ Tag',
	type: 'document',
	fields: [
		defineField({
			name: 'name',
			title: 'Name',
			type: 'string',
		}),
	],
})

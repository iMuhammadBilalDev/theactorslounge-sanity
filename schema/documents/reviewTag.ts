import { defineField, defineType } from 'sanity'

export const reviewTag = defineType({
	name: 'reviewTag',
	title: 'Review Tag',
	type: 'document',
	fields: [
		defineField({
			name: 'name',
			title: 'Name',
			type: 'string',
		}),
	],
})

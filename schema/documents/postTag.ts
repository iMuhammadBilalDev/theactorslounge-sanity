import { defineField, defineType } from 'sanity'

export const postTag = defineType({
	name: 'postTag',
	title: 'Post Tag',
	type: 'document',
	fields: [
		defineField({
			name: 'name',
			title: 'Name',
			type: 'string',
		}),
	],
})

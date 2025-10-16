import { defineField, defineType } from 'sanity'

export const card = defineType({
	name: 'card',
	title: 'Card',
	type: 'object',
	fields: [
		defineField({
			title: 'Title',
			name: 'title',
			type: 'string',
		}),
		defineField({
			title: 'Subtitle',
			name: 'subtitle',
			type: 'string',
		}),
		defineField({
			title: 'Description',
			name: 'description',
			type: 'string',
		}),
		defineField({
			title: 'Image',
			name: 'image',
			type: 'image',
		}),
		defineField({
			title: 'Person',
			name: 'person',
			type: 'reference',
			to: [{ type: 'person' }],
		}),
		defineField({
			title: 'Link',
			name: 'link',
			type: 'link',
		}),
	],
})

import { defineField, defineType } from 'sanity'

export const post = defineType({
	name: 'post',
	title: 'Post',
	type: 'document',
	fields: [
		defineField({
			name: 'title',
			title: 'Title',
			type: 'string',
		}),
		defineField({
			name: 'author',
			title: 'Author',
			type: 'reference',
			to: { type: 'person' },
		}),
		defineField({
			name: 'body',
			title: 'Body',
			type: 'array',
			of: [{ type: 'block' }],
		}),
		defineField({
			name: 'category',
			title: 'Category',
			type: 'reference',
			to: { type: 'postCategory' },
		}),
		defineField({
			name: 'tags',
			title: 'Tag(s)',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'postTag' } }],
		}),
	],
})

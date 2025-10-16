import { defineArrayMember, defineField, defineType } from 'sanity'

export const reviews = defineType({
	title: 'Reviews',
	name: 'reviews',
	type: 'object',
	fields: [
		defineField({
			title: 'Heading',
			name: 'heading',
			type: 'string',
		}),
		defineField({
			title: 'Subtitle',
			name: 'subtitle',
			type: 'string',
		}),
		defineField({
			title: 'Paragraph',
			name: 'paragraph',
			type: 'string',
		}),
		defineField({
			title: 'Filter with Tags',
			name: 'filter',
			type: 'boolean',
		}),
		defineField({
			title: 'Reviews: Matching Tag(s)',
			name: 'tags',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'reference',
					to: [{ type: 'reviewTag' }],
				}),
			],
			hidden: ({ parent }) => !parent?.filter,
		}),
		defineField({
			title: 'Reviews: Hand-Picked',
			name: 'selectedReviews',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'reference',
					to: [{ type: 'review' }],
				}),
			],
		}),
	],
})

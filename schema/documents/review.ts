import { defineField, defineType } from 'sanity'
import type { Reference } from 'sanity'

export const review = defineType({
	name: 'review',
	title: 'Review',
	type: 'document',
	fields: [
		defineField({
			name: 'author',
			title: 'Author',
			type: 'reference',
			to: { type: 'person' },
		}),
		defineField({
			name: 'authorSubtitle',
			title: 'Author Subtitle',
			type: 'string',
		}),
		defineField({
			name: 'review',
			title: 'Review',
			type: 'text',
		}),
		defineField({
			name: 'reviewFull',
			title: 'Review (Long Version)',
			type: 'text',
		}),
		defineField({
			name: 'tags',
			title: 'Tag(s)',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'reviewTag' } }],
		}),
		defineField({
			name: 'link',
			title: 'Google Review Link',
			type: 'url',
		}),
	],
	preview: {
		select: {
			title: 'author.name',
			subtitle: 'author.schools.0.city',
		},
		prepare({ title, subtitle }: { title: string; subtitle: string }) {
			return {
				title: title || 'Unknown Author',
				subtitle: subtitle || '',
			}
		},
	},
})

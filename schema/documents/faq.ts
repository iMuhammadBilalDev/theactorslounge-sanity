import { defineField, defineType } from 'sanity'

export const faq = defineType({
	name: 'faq',
	title: 'FAQ',
	type: 'document',
	fields: [
		defineField({
			name: 'question',
			title: 'Question',
			type: 'string',
		}),
		defineField({
			name: 'answer',
			title: 'Answer',
			type: 'array',
			of: [{ type: 'block' }],
		}),
		defineField({
			name: 'tags',
			title: 'Tag(s)',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'faqTag' } }],
		}),
	],
})

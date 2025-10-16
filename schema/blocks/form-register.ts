import { defineField, defineType } from 'sanity'

export const formInterest = defineType({
	name: 'formInterest',
	title: 'Register Interest Form',
	type: 'object',
	fields: [
		defineField({
			title: 'Heading',
			name: 'heading',
			type: 'string',
		}),
		defineField({
			title: 'Description',
			name: 'description',
			type: 'text',
		}),
		defineField({
			title: 'Feedback Message: Thank You',
			name: 'feedbackSuccess',
			type: 'array',
			of: [{ type: 'block' }],
		}),
		defineField({
			title: 'Feedback Message: Error',
			name: 'feedbackError',
			type: 'array',
			of: [{ type: 'block' }],
		}),
	],
})

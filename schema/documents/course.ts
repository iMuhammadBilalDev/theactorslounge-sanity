import { defineArrayMember, defineField, defineType } from 'sanity'

export const course = defineType({
	name: 'course',
	title: 'Course',
	type: 'document',
	groups: [
		{
			title: 'Course Specification',
			name: 'spec',
			default: true,
		},
		{
			title: 'Media',
			name: 'media',
		},
	],
	fields: [
		defineField({
			name: 'title',
			title: 'Title',
			type: 'string',
			group: 'spec',
		}),
		defineField({
			name: 'intro',
			title: 'Intro',
			type: 'text',
			group: 'spec',
		}),
		defineField({
			name: 'video',
			title: 'Video URL',
			type: 'string',
			group: 'media',
		}),
		defineField({
			title: 'Images',
			name: 'images',
			type: 'array',
			validation: (rule) => rule.max(4),
			of: [
				defineArrayMember({
					type: 'image',
					options: {
						hotspot: true,
					},
				}),
			],
			group: 'media',
		}),
		defineField({
			name: 'parts',
			title: 'Course Parts',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					title: 'Part',
					fields: [
						defineField({
							name: 'title',
							title: 'Part Title',
							type: 'string',
						}),
						defineField({
							name: 'keyPointsHeading',
							title: 'Key Points Heading',
							type: 'string',
						}),
						defineField({
							name: 'keyPoints',
							title: 'Key Points',
							type: 'array',
							of: [{ type: 'string' }],
						}),
						defineField({
							title: 'Description',
							name: 'description',
							type: 'array',
							of: [{ type: 'block' }],
						}),
					],
				}),
			],
			group: 'spec',
		}),
		defineField({
			title: 'FAQs',
			name: 'faqs',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'faq' }] }],
			group: 'spec',
		}),
	],
})

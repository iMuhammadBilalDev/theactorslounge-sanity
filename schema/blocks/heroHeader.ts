import { defineField, defineType } from 'sanity'

export const heroHeader = defineType({
	name: 'heroHeader',
	title: 'Hero Header',
	type: 'object',
	groups: [
		{
			title: 'Text',
			name: 'text',
			default: true,
		},
		{
			title: 'Buttons',
			name: 'buttons',
		},
		{
			title: 'Image/Video',
			name: 'media',
		},
	],
	fields: [
		defineField({
			name: 'title',
			title: 'Title',
			type: 'string',
			group: 'text',
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: 'subtitle',
			title: 'Sub-Title',
			type: 'string',
			group: 'text',
		}),
		defineField({
			name: 'bgImage',
			title: 'Background Image',
			type: 'image',
			group: 'media',
		}),
		defineField({
			name: 'bgVideo',
			title: 'Background Video URL',
			type: 'url',
			group: 'media',
		}),
		defineField({
			name: 'bgVideoFull',
			title: 'Full Video URL',
			description:
				'Video typically with sound that can be played over the top of the hero header.',
			type: 'url',
			group: 'media',
		}),
		defineField({
			name: 'buttonPrimary',
			title: 'Primary Button',
			type: 'link',
			group: 'buttons',
		}),
		defineField({
			name: 'buttonSecondary',
			title: 'Seconday Button',
			type: 'link',
			group: 'buttons',
		}),
	],
})

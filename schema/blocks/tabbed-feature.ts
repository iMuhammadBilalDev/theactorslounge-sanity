import { defineField, defineType } from 'sanity'

export const tabbedFeature = defineType({
	name: 'tabbedFeature',
	title: 'Feature: Tabs',
	type: 'object',
	groups: [
		{
			title: 'Header',
			name: 'header',
			default: true,
		},
		{
			title: 'Tabs',
			name: 'tabs',
		},
		{
			title: 'Background Colour',
			name: 'theme',
		},
	],
	fields: [
		defineField({
			title: 'Heading',
			name: 'heading',
			type: 'string',
			group: 'header',
		}),
		defineField({
			title: 'Subtitle',
			name: 'subtitle',
			type: 'string',
			group: 'header',
		}),
		defineField({
			title: 'Description',
			name: 'description',
			type: 'string',
			group: 'header',
		}),
		defineField({
			title: 'Tabs',
			name: 'tabs',
			group: 'tabs',
			type: 'array',
			of: [
				{
					type: 'object',
					name: 'tab',
					fields: [
						{
							title: 'Heading',
							name: 'heading',
							type: 'string',
						},
						{
							title: 'Description',
							name: 'description',
							type: 'text',
						},
						{
							title: 'Image',
							name: 'image',
							type: 'image',
							options: {
								hotspot: true,
							},
						},
						{
							name: 'button',
							title: 'Button',
							type: 'link',
						},
					],
				},
			],
		}),
		defineField({
			title: 'Burgundy',
			name: 'themeDark',
			type: 'boolean',
			group: 'theme',
		}),
	],
})

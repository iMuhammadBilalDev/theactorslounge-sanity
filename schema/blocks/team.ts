import { defineField, defineType } from 'sanity'

export const team = defineType({
	name: 'team',
	title: 'Team',
	type: 'object',
	groups: [
		{
			title: 'Main Content',
			name: 'main',
			default: true,
		},
		{
			title: 'Buttons',
			name: 'buttons',
		},
		{
			title: 'Style',
			name: 'style',
		},
	],
	fields: [
		defineField({
			title: 'Heading',
			name: 'heading',
			type: 'string',
			group: 'main',
		}),
		defineField({
			title: 'Subtitle',
			name: 'subtitle',
			type: 'string',
			group: 'main',
		}),
		defineField({
			title: 'Description',
			name: 'description',
			type: 'text',
			group: 'main',
		}),
		defineField({
			title: 'Primary Button',
			name: 'buttonPrimary',
			type: 'link',
			group: 'buttons',
		}),
		defineField({
			title: 'Secondary Button',
			name: 'buttonSecondary',
			type: 'link',
			group: 'buttons',
		}),
		defineField({
			title: 'Team Members',
			name: 'teamMembers',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'person' }] }],
			group: 'main',
		}),
		defineField({
			name: 'paddingTop',
			title: 'Padding: Top',
			type: 'string',
			options: {
				list: [
					{ title: 'Default', value: 'Default' },
					{ title: 'Reduced', value: 'Reduced' },
					{ title: 'None', value: 'None' },
				],
			},
			initialValue: 'Default',
			group: 'style',
		}),
		defineField({
			name: 'paddingBottom',
			title: 'Padding: Bottom',
			type: 'string',
			options: {
				list: [
					{ title: 'Default', value: 'Default' },
					{ title: 'Reduced', value: 'Reduced' },
					{ title: 'None', value: 'None' },
				],
			},
			initialValue: 'Default',
			group: 'style',
		}),
	],
})

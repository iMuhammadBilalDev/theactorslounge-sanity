import { defineField, defineType } from 'sanity'

export const simpleText = defineType({
	name: 'simpleText',
	title: 'Simple Text',
	type: 'object',
	groups: [
		{
			title: 'Main Content',
			name: 'main',
			default: true,
		},
		{
			title: 'Background Colour',
			name: 'theme',
		},
	],
	fields: [
		defineField({
			title: 'Content',
			name: 'content',
			type: 'array',
			of: [{ type: 'block' }, { type: 'image' }],
			group: 'main',
		}),
		defineField({
			title: 'Narrow Width',
			name: 'narrowWidth',
			type: 'boolean',
			group: 'main',
			initialValue: true,
		}),
		defineField({
			title: 'Burgundy',
			name: 'themeDark',
			type: 'boolean',
			group: 'theme',
		}),
	],
})

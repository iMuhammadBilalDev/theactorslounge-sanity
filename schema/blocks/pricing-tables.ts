import { defineArrayMember, defineField, defineType } from 'sanity'

export const pricingTables = defineType({
	name: 'pricingTables',
	title: 'Pricing Table',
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
			title: 'Description',
			name: 'description',
			type: 'string',
		}),
		defineField({
			name: 'button',
			title: 'Button',
			type: 'link',
		}),
		defineField({
			name: 'pricingTable',
			title: 'Pricing Information',
			type: 'pricingTable',
		}),
	],
})

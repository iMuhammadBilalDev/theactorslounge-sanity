import { defineType } from 'sanity'

export const address = defineType({
	name: 'address',
	title: 'Address',
	type: 'object',
	fields: [
		{
			name: 'street',
			title: 'Street',
			type: 'string',
		},
		{
			name: 'city',
			title: 'City',
			type: 'string',
		},
		{
			name: 'county',
			title: 'County',
			type: 'string',
		},
		{
			name: 'postalCode',
			title: 'Postal Code',
			type: 'string',
			validation: (Rule) =>
				Rule.regex(/^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/, {
					name: 'postal code',
					invert: false, // Boolean to allow any string except the pattern
				}).error('Invalid UK postal code'),
		},
	],
})

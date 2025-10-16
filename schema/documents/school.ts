import { defineField, defineType } from 'sanity'

export const school = defineType({
	name: 'school',
	title: 'School',
	type: 'document',
	fields: [
		defineField({
			title: 'City',
			name: 'city',
			type: 'string',
		}),
		defineField({
			title: 'Description',
			name: 'description',
			type: 'string',
		}),
		defineField({
			title: 'Image',
			name: 'image',
			type: 'image',
			options: {
				hotspot: true,
			},
		}),
		defineField({
			title: 'Teachers',
			name: 'teachers',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'person' } }],
		}),
		defineField({
			title: 'Class Venue',
			name: 'venueClass',
			type: 'reference',
			to: { type: 'venue' },
		}),
		defineField({
			title: 'Showcase Venue',
			name: 'venueShowcase',
			type: 'reference',
			to: { type: 'venue' },
		}),
	],
})

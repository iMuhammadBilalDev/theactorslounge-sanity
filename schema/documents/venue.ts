import { defineField, defineType } from 'sanity'

export const venue = defineType({
	name: 'venue',
	title: 'Venue',
	type: 'document',
	fields: [
		defineField({
			title: 'Location',
			name: 'location',
			type: 'string',
		}),
		defineField({
			title: 'Venue Name',
			name: 'name',
			type: 'string',
		}),
		defineField({
			title: 'Address',
			name: 'address',
			type: 'address',
		}),
		defineField({
			title: 'Directions',
			name: 'directions',
			type: 'text',
		}),
		defineField({
			title: 'Parking Information',
			name: 'parking',
			type: 'text',
		}),
	],
	preview: {
		select: {
			location: 'location',
			venueName: 'name',
		},
		prepare({ venueName, location }) {
			return {
				title: `${venueName}`,
				subtitle: `${location}`,
			}
		},
	},
})

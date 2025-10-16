import { defineField, defineType } from 'sanity'

export const event = defineType({
	name: 'event',
	title: 'Event',
	type: 'document',
	fields: [
		defineField({
			name: 'name',
			title: 'Name',
			type: 'string',
		}),
		defineField({
			name: 'type',
			title: 'Type',
			type: 'reference',
			to: { type: 'eventType' },
		}),
		defineField({
			name: 'courseGroup',
			title: 'Course Group',
			type: 'string',
		}),
		defineField({
			name: 'description',
			title: 'Description',
			type: 'text',
		}),
		defineField({
			name: 'venue',
			title: 'Venue',
			type: 'reference',
			to: { type: 'venue' },
		}),
		defineField({
			name: 'dateTime',
			title: 'Date/Time',
			type: 'datetime',
		}),
	],
})

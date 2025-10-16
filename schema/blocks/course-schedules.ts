import { defineArrayMember, defineField, defineType } from 'sanity'

export const courseSchedules = defineType({
	name: 'courseSchedules',
	title: 'Course Schedules',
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
			title: 'Course Schedules',
			name: 'items',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'courseSchedule' }] }],
		}),
	],
})

import { defineField, defineType } from 'sanity'

export const courseSchedule = defineType({
	name: 'courseSchedule',
	title: 'Course Schedule',
	type: 'document',
	fields: [
		defineField({
			name: 'classLocation',
			title: 'Class Location',
			type: 'string',
		}),
		defineField({
			name: 'course',
			title: 'Course',
			type: 'reference',
			to: [{ type: 'course' }],
		}),
		defineField({
			name: 'startDate',
			title: 'Start Date',
			type: 'string',
		}),
		defineField({
			name: 'duration',
			title: 'Duration',
			type: 'string',
		}),
		defineField({
			name: 'daysTimes',
			title: 'Days/Times',
			type: 'string',
		}),
		defineField({
			name: 'courseLink',
			title: 'Course Page Link',
			type: 'link',
		}),
		defineField({
			name: 'venue',
			title: 'Venue',
			type: 'reference',
			to: [{ type: 'venue' }],
		}),
	],
	preview: {
		select: {
			location: 'classLocation',
			courseTitle: 'course.title',
		},
		prepare({ courseTitle, location }) {
			return {
				title: `${location}`,
				subtitle: `${courseTitle}`,
			}
		},
	},
})

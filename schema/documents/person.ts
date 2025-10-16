import { defineField, defineType } from 'sanity'

export const person = defineType({
	name: 'person',
	title: 'Person',
	type: 'document',
	fields: [
		defineField({
			name: 'name',
			title: 'Name',
			type: 'string',
		}),
		defineField({
			name: 'picture',
			title: 'Picture',
			type: 'image',
		}),
		defineField({
			name: 'role',
			title: 'Role',
			type: 'string',
			options: {
				list: [
					{ title: 'Core Tutor', value: 'Core Tutor' },
					{ title: 'Visiting Tutor', value: 'Visiting Tutor' },
					{ title: 'Staff Member', value: 'Staff Member' },
					{ title: 'Student', value: 'Student' },
				],
			},
		}),
		defineField({
			name: 'schools',
			title: 'School(s)',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'school' } }],
		}),
		defineField({
			name: 'specialisms',
			title: 'Specialisms',
			type: 'array',
			of: [{ type: 'string' }],
			hidden: ({ parent }) => !parent?.role?.includes('Tutor'),
		}),
		defineField({
			name: 'biography',
			title: 'Biography',
			type: 'text',
		}),
		defineField({
			name: 'linkedIn',
			title: 'LinkedIn',
			type: 'url',
		}),
		defineField({
			name: 'instagram',
			title: 'Instagram',
			type: 'url',
		}),
		defineField({
			name: 'facebook',
			title: 'Facebook',
			type: 'url',
		}),
		defineField({
			name: 'x',
			title: 'X',
			type: 'url',
		}),
	],
})

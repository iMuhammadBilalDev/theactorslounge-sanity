import { defineField, defineType } from 'sanity'
// import { PiFlowArrow } from 'react-icons/pi'

export const redirect = defineType({
	name: 'redirect',
	title: 'Redirect',
	// icon: PiFlowArrow,
	type: 'object',
	fields: [
		defineField({
			name: 'source',
			type: 'string',
			placeholder: '/, /blog/:path*, etc',
		}),
		defineField({
			name: 'destination',
			type: 'string',
			placeholder: '/, /blog/:path*, etc',
			description: (
				<a
					href="https://nextjs.org/docs/app/api-reference/next-config-js/redirects"
					target="_blank"
				>
					Next.js Documentation
				</a>
			),
		}),
		defineField({
			name: 'permanent',
			type: 'boolean',
			initialValue: true,
			description:
				'Important for notifying search engines. Turn OFF if redirect is temporary.',
		}),
	],
	preview: {
		select: {
			title: 'source',
			destination: 'destination',
		},
		prepare: ({ title, destination }) => ({
			title,
			subtitle: `to ${destination}`,
		}),
	},
})

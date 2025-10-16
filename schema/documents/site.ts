import { defineField, defineType } from 'sanity'

export const site = defineType({
	name: 'site',
	title: 'Site',
	type: 'document',
	groups: [
		{ name: 'general', title: 'General', default: true },
		{ name: 'header', title: 'Header' },
		{ name: 'footer', title: 'Footer' },
		{ name: 'sharing', title: 'Sharing' },
		{ name: 'redirects', title: 'Redirects' },
	],
	fields: [
		defineField({
			title: 'Internal Label',
			name: 'title',
			type: 'string',
			group: 'general',
		}),
		defineField({
			title: 'Public Title',
			name: 'titlePublic',
			type: 'string',
			group: 'general',
		}),
		defineField({
			title: 'Main Website (www.theactorslounge.co.uk)',
			name: 'main',
			type: 'boolean',
			group: 'general',
		}),
		defineField({
			title: 'Sub-Domain',
			name: 'subdomain',
			type: 'string',
			group: 'general',
			validation: (rule) =>
				rule.custom((field, context) =>
					context.document?.main === false && field === undefined
						? 'Required to render the site accessible.'
						: true,
				),
			hidden: ({ parent }) => parent?.main === true,
		}),
		defineField({
			title: 'Open Graph Image (Global)',
			name: 'ogimage',
			description: 'Used for social sharing previews.',
			type: 'image',
			group: 'sharing',
		}),
		defineField({
			title: 'Announcement',
			name: 'announcement',
			type: 'array',
			of: [{ type: 'block' }],
			group: 'header',
		}),
		defineField({
			name: 'headerMenu',
			type: 'array',
			of: [
				{
					type: 'object',
					name: 'menuItem',
					fields: [
						{
							title: 'Link',
							name: 'link',
							type: 'link',
						},
						{
							title: 'Sub-Menu',
							name: 'subMenu',
							type: 'array',
							of: [
								{
									type: 'object',
									name: 'subMenuItem',
									fields: [
										{
											title: 'Link',
											name: 'link',
											type: 'link',
										},
										{
											title: 'Caption',
											name: 'caption',
											type: 'string',
										},
									],
									preview: {
										select: {
											link: 'link.label',
										},
										prepare({ link }) {
											return {
												title: `${link}`,
											}
										},
									},
								},
							],
						},
					],
					preview: {
						select: {
							link: 'link.label',
						},
						prepare({ link }) {
							return {
								title: `${link}`,
							}
						},
					},
				},
			],
			group: 'header',
		}),
		defineField({
			name: 'footerMenu',
			type: 'array',
			of: [{ type: 'link' }],
			group: 'footer',
		}),
		defineField({
			name: 'copyright',
			title: 'Copyright Notice',
			type: 'string',
			group: 'footer',
		}),
		defineField({
			name: 'redirects',
			title: 'Redirects',
			type: 'array',
			of: [{ type: 'redirect' }],
			group: 'redirects',
		}),
	],
})

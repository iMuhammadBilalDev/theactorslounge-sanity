import { defineField, defineType } from 'sanity'
// import { VscLink } from 'react-icons/vsc'

export const link = defineType({
	name: 'link',
	title: 'Link',
	// icon: VscLink,
	type: 'object',
	options: {
		columns: 2,
	},
	fields: [
		defineField({
			name: 'label',
			type: 'string',
		}),
		defineField({
			name: 'type',
			title: 'Destination',
			type: 'string',
			options: {
				layout: 'radio',
				list: [
					{ title: 'Internal Page', value: 'internal' },
					{ title: 'External URL', value: 'external' },
				],
			},
			initialValue: 'external',
		}),
		defineField({
			name: 'internal',
			title: 'Page',
			type: 'reference',
			to: [{ type: 'page' }, { type: 'post' }],
			hidden: ({ parent }) => parent?.type !== 'internal',
		}),
		defineField({
			name: 'external',
			title: 'External URL',
			type: 'url',
			validation: (Rule) =>
				Rule.uri({
					scheme: ['http', 'https', 'mailto', 'tel'],
					allowRelative: true,
				}),
			hidden: ({ parent }) => parent?.type !== 'external',
		}),
		defineField({
			name: 'params',
			title: 'URL Parameters',
			type: 'string',
			hidden: ({ parent }) => parent?.type !== 'internal',
		}),
	],
	preview: {
		select: {
			label: 'label',
			_type: 'internal._type',
			title: 'Internal.title',
			slug: 'internal.metadata.slug.current',
			external: 'external',
			params: 'params',
		},
		prepare: ({ label, _type, title, slug, external, params }) => ({
			title: label || title,
			subtitle: [
				_type === 'post' ? '/blog' : null,
				external || (slug && (slug === 'index' ? '/' : `/${slug}`)),
				params,
			]
				.filter(Boolean)
				.join(''),
		}),
	},
})

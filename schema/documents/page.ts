import { defineArrayMember, defineField, defineType } from 'sanity'
import { resolveSlug } from '../../util/slug'
import { Page } from '../../sanity.types'

export const page = defineType({
	name: 'page',
	title: 'Page',
	type: 'document',
	groups: [
		{ name: 'meta', title: 'Meta', default: true },
		{ name: 'content', title: 'Content' },
	],
	fields: [
		defineField({
			name: 'site',
			title: 'Site',
			type: 'reference',
			to: [{ type: 'site' }],
			validation: (Rule) => Rule.required(),
			group: 'meta',
		}),
		defineField({
			name: 'title',
			title: 'Internal Label',
			type: 'string',
			group: 'meta',
		}),
		defineField({
			name: 'isHomePage',
			title: 'Is Home Page',
			type: 'boolean',
			initialValue: false,
			group: 'meta',
		}),
		defineField({
			name: 'parent',
			title: 'Parent Page',
			type: 'reference',
			to: [{ type: 'page' }],
			group: 'meta',
			description: 'Select a parent page for hierarchical slugs.',
		}),
		defineField({
			name: 'slug',
			type: 'slug',
			title: 'Slug',
			options: {
				source: async (doc) => await resolveSlug(doc as Page),
				isUnique: (slug, context) => context.defaultIsUnique(slug, context),
				slugify: (input) => input,
			},
			validation: (Rule) =>
				Rule.custom((slug, context) => {
					if (!slug) return 'Slug is required'
					if (slug.current?.includes(' ')) return 'Slug cannot contain spaces'
					const slashCount = (slug.current?.match(/\//g) || []).length
					if (!context.document?.parent && slashCount > 1) {
						return 'Only one "/" allowed when no parent page is selected'
					}
					return true
				}),
			group: 'meta',
		}),
		defineField({
			name: 'metaTitle',
			title: 'Page Title',
			type: 'string',
			group: 'meta',
		}),
		defineField({
			name: 'metaDescription',
			title: 'Description',
			type: 'string',
			group: 'meta',
		}),
		defineField({
			name: 'noIndex',
			title: 'No Index',
			type: 'boolean',
			group: 'meta',
		}),
		defineField({
			title: 'Breadcrumb Links',
			name: 'breadcrumbs',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'link',
				}),
			],
			hidden: ({ parent }) => parent?.isHomePage === true,
			group: 'meta',
		}),
		defineField({
			name: 'contentType',
			title: 'Content Type',
			type: 'string',
			initialValue: 'blocks',
			options: {
				list: [
					{ title: 'Blocks', value: 'blocks' },
					{ title: 'Course', value: 'course' },
				],
				layout: 'dropdown',
			},
			group: 'content',
			validation: (Rule) => Rule.required().error('Content type is required.'),
		}),
		defineField({
			name: 'blocks',
			title: 'Blocks',
			type: 'array',
			group: 'content',
			hidden: ({ parent }) => parent?.contentType !== 'blocks',
			of: [
				defineArrayMember({
					title: 'Bento Grid',
					name: 'bentoGrid',
					type: 'bentoGrid',
				}),
				defineArrayMember({
					title: 'Call To Action',
					name: 'callToAction',
					type: 'callToAction',
				}),
				defineArrayMember({
					title: 'Course Schedules',
					name: 'courseSchedules',
					type: 'courseSchedules',
				}),
				defineArrayMember({
					title: 'FAQs',
					name: 'faqs',
					type: 'faqs',
				}),
				defineArrayMember({
					title: 'Feature',
					name: 'feature',
					type: 'feature',
				}),
				defineArrayMember({
					title: 'Feature: Tabs',
					name: 'tabbedFeature',
					type: 'tabbedFeature',
				}),
				defineArrayMember({
					title: 'Feature: Large',
					name: 'featureLarge',
					type: 'featureLarge',
				}),
				defineArrayMember({
					title: 'Gallery',
					name: 'gallery',
					type: 'gallery',
				}),
				defineArrayMember({
					title: 'Grid',
					name: 'grid',
					type: 'grid',
				}),
				defineArrayMember({
					title: 'Hero Header',
					name: 'heroHeader',
					type: 'heroHeader',
				}),
				defineArrayMember({
					title: 'Logos',
					name: 'logos',
					type: 'logos',
				}),
				defineArrayMember({
					title: 'Page Header',
					name: 'pageHeader',
					type: 'pageHeader',
				}),
				defineArrayMember({
					title: 'Post Grid',
					name: 'postGrid',
					type: 'postGrid',
				}),
				defineArrayMember({
					title: 'Pricing Tables',
					name: 'pricingTables',
					type: 'pricingTables',
				}),
				defineArrayMember({
					title: 'Form: Register Interest',
					name: 'formInterest',
					type: 'formInterest',
				}),
				defineArrayMember({
					title: 'Reviews',
					name: 'reviews',
					type: 'reviews',
				}),
				defineArrayMember({
					title: 'Schools Grid',
					name: 'schoolsGrid',
					type: 'schoolsGrid',
				}),
				defineArrayMember({
					title: 'Simple Text',
					name: 'simpleText',
					type: 'simpleText',
				}),
				defineArrayMember({
					title: 'Team',
					name: 'team',
					type: 'team',
				}),
			],
		}),
		defineField({
			name: 'course',
			title: 'Course',
			type: 'reference',
			to: [{ type: 'course' }],
			group: 'content',
			hidden: ({ parent }) => parent?.contentType !== 'course',
		}),
	],
})

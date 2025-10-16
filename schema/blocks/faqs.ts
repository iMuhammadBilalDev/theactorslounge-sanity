import {defineField, defineType} from 'sanity'

export const faqs = defineType({
  name: 'faqs',
  title: 'FAQs',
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
      title: 'Paragraph',
      name: 'paragraph',
      type: 'string',
    }),
    defineField({
      title: 'Questions',
      name: 'questions',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'faq'}]}],
    }),
    defineField({
      title: 'Footer Heading',
      name: 'headingFooter',
      type: 'string',
    }),
    defineField({
      title: 'Footer Paragraph',
      name: 'paragraphFooter',
      type: 'string',
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'link',
    }),
  ],
})

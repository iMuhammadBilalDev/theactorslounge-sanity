import { defineField, defineType } from 'sanity'

export const schoolsGrid = defineType({
  name: 'schoolsGrid',
  title: 'Schools Grid',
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
      title: 'Schools',
      name: 'schools',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'school'}]}],
    }),
    defineField({
      title: 'Filler Text',
      name: 'fillerText',
      type: 'string',
    }),
    defineField({
      title: 'Button Text',
      name: 'buttonText',
      type: 'string',
    }),
  ],
})

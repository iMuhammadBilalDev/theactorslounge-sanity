import {defineField, defineType} from 'sanity'

export const grid = defineType({
  name: 'grid',
  title: 'Grid',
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
      title: 'Items',
      name: 'items',
      type: 'array',
      of: [{type: 'card'}],
    }),
  ],
})

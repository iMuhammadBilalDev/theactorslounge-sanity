import {defineArrayMember, defineField, defineType} from 'sanity'

export const gallery = defineType({
  name: 'gallery',
  title: 'Gallery',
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
      title: 'Images',
      name: 'images',
      type: 'array',
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: 'image',
        }),
      ],
    }),
  ],
})

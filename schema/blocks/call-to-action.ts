import {defineField, defineType} from 'sanity'

export const callToAction = defineType({
  name: 'callToAction',
  title: 'Call To Action',
  type: 'object',
  groups: [
    {
      name: 'text',
      title: 'Text',
      default: true,
    },
    {
      name: 'buttons',
      title: 'Buttons',
    },
    {
      name: 'image',
      title: 'Image',
    },
  ],
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'text',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'string',
      group: 'text',
    }),
    defineField({
      name: 'bgImage',
      title: 'Background Image',
      type: 'image',
      group: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'buttonPrimary',
      title: 'Primary Button',
      type: 'link',
      group: 'buttons',
    }),
    defineField({
      name: 'buttonSecondary',
      title: 'Seconday Button',
      type: 'link',
      group: 'buttons',
    }),
  ],
})

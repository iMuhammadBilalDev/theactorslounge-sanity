import { defineArrayMember, defineField, defineType } from 'sanity'

export const featureLarge = defineType({
  name: 'featureLarge',
  title: 'Feature: Large',
  type: 'object',
  groups: [
    {
      title: 'Main Content',
      name: 'main',
      default: true,
    },
    {
      title: 'Buttons',
      name: 'buttons',
    },
    {
      title: 'Images',
      name: 'images',
    },
    {
      title: 'Background Colour',
      name: 'theme',
    },
  ],
  fields: [
    defineField({
      title: 'Subtitle',
      name: 'subtitle',
      type: 'string',
      group: 'main',
    }),
    defineField({
      title: 'Heading',
      name: 'heading',
      type: 'string',
      group: 'main',
    }),
    defineField({
      title: 'Content',
      name: 'content',
      type: 'array',
      of: [{ type: 'block' }],
      group: 'main',
    }),
    defineField({
      name: 'buttonPrimary',
      title: 'Primary Button',
      type: 'link',
      group: 'buttons',
    }),
    defineField({
      name: 'buttonSecondary',
      title: 'Secondary Button',
      type: 'link',
      group: 'buttons',
    }),
    defineField({
      title: 'Images',
      name: 'images',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {
            hotspot: true,
          },
        }),
      ],
      group: 'images',
    }),
    defineField({
      title: 'Burgundy',
      name: 'themeDark',
      type: 'boolean',
      group: 'theme',
    }),
  ],
})

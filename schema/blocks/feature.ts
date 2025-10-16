import {defineArrayMember, defineField, defineType} from 'sanity'

export const feature = defineType({
  name: 'feature',
  title: 'Feature',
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
      title: 'Secondary Content',
      name: 'secondary',
    },
    {
      title: 'Background Colour',
      name: 'theme',
    },
  ],
  fields: [
    defineField({
      title: 'Heading',
      name: 'heading',
      type: 'string',
      group: 'main',
    }),
    defineField({
      title: 'Subtitle',
      name: 'subtitle',
      type: 'string',
      group: 'main',
    }),
    defineField({
      title: 'Description',
      name: 'description',
      type: 'text',
      group: 'main',
    }),
    defineField({
      title: 'Position Right',
      name: 'textRight',
      type: 'boolean',
      group: 'main',
    }),
    defineField({
      title: 'Content Type',
      name: 'secondaryContentType',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {
            title: 'Images',
            value: 'images',
          },
          {
            title: 'Bullet Points',
            value: 'bullets',
          },
        ],
      },
      group: 'secondary',
    }),
    defineField({
      title: 'Main Image',
      name: 'imageMain',
      type: 'image',
      options: {
        hotspot: true,
      },
      hidden: ({parent}) => parent?.secondaryContentType !== 'images',
      group: 'secondary',
    }),
    defineField({
      title: 'Secondary Images',
      name: 'imagesSecondary',
      type: 'array',
      validation: (rule) => rule.max(2),
      of: [
        defineArrayMember({
          type: 'image',
          options: {
            hotspot: true,
          },
        }),
      ],
      hidden: ({parent}) => parent?.secondaryContentType !== 'images',
      group: 'secondary',
    }),
    defineField({
      title: 'Bullet Points',
      name: 'bullets',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'bullet',
          fields: [
            {
              name: 'heading',
              type: 'string',
            },
            {
              name: 'description',
              type: 'string',
            },
          ],
        },
      ],
      hidden: ({parent}) => parent?.secondaryContentType !== 'bullets',
      group: 'secondary',
    }),
    defineField({
      title: 'Style: Connection line between bullets',
      name: 'bulletLine',
      type: 'boolean',
      hidden: ({parent}) => parent?.secondaryContentType !== 'bullets',
      group: 'secondary',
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
    defineField({
      title: 'Burgundy',
      name: 'themeDark',
      type: 'boolean',
      group: 'theme',
    }),
  ],
  initialValue: {
    secondaryContentType: 'images',
  },
})

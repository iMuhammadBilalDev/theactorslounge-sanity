import {defineArrayMember, defineField, defineType} from 'sanity'

export const logos = defineType({
  name: 'logos',
  title: 'Logos',
  type: 'object',
  groups: [
    {
      name: 'buttons',
      title: 'Buttons',
    },
  ],
  fields: [
    defineField({
      name: 'logos',
      title: 'Logo(s)',
      type: 'array',
      of: [
        defineArrayMember({
          title: 'Logo',
          name: 'logo',
          type: 'image',
        }),
      ],
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'string',
    }),
  ],
})

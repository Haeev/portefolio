import { defineField, defineType } from 'sanity'

const blockContent = {
  type: 'array' as const,
  of: [
    {
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
      ],
      lists: [{ title: 'Bullet', value: 'bullet' }],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Lien',
            fields: [
              {
                name: 'href',
                type: 'url',
                title: 'URL',
                validation: (Rule: { required: () => unknown }) => Rule.required(),
              },
            ],
          },
        ],
      },
    },
  ],
}

export const localeBlock = defineType({
  name: 'localeBlock',
  title: 'Portable Text bilingue',
  type: 'object',
  fields: [
    defineField({ name: 'fr', title: 'Français', ...blockContent }),
    defineField({ name: 'en', title: 'English', ...blockContent }),
  ],
})

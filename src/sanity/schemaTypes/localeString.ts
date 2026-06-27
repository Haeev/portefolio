import { defineField, defineType } from 'sanity'

export const localeString = defineType({
  name: 'localeString',
  title: 'Texte bilingue',
  type: 'object',
  fields: [
    defineField({
      name: 'fr',
      title: 'Français',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'en',
      title: 'English',
      type: 'string',
    }),
  ],
})

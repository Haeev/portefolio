import { CaseIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Projet',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title.fr', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pitch',
      title: 'Pitch',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'context',
      title: 'Contexte',
      type: 'localeString',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeBlock',
    }),
    defineField({
      name: 'learnings',
      title: 'Ce que j\'ai appris',
      type: 'localeBlock',
    }),
    defineField({
      name: 'stack',
      title: 'Stack',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'role',
      title: 'Rôle',
      type: 'string',
    }),
    defineField({
      name: 'links',
      title: 'Liens',
      type: 'object',
      fields: [
        defineField({ name: 'repo', title: 'Repository', type: 'url' }),
        defineField({ name: 'live', title: 'Live', type: 'url' }),
        defineField({ name: 'article', title: 'Article', type: 'url' }),
      ],
    }),
    defineField({
      name: 'cover',
      title: 'Cover',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'images',
      title: 'Galerie',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'status',
      title: 'Statut',
      type: 'string',
      options: {
        list: [
          { title: 'En cours', value: 'inProgress' },
          { title: 'Terminé', value: 'completed' },
          { title: 'Archivé', value: 'archived' },
        ],
        layout: 'radio',
      },
      initialValue: 'completed',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Mis en avant (home)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Ordre',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Ordre',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title.fr',
      subtitle: 'role',
      media: 'cover',
    },
  },
})

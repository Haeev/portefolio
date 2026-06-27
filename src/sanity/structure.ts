import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenu')
    .items([
      S.listItem()
        .title('Projets')
        .schemaType('project')
        .child(
          S.documentTypeList('project')
            .title('Projets')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
      ...S.documentTypeListItems().filter((item) => item.getId() !== 'project'),
    ])

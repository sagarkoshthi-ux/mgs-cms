import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schemaTypes } from './schema'

export default defineConfig({
  name: 'default',
  title: 'Mountain Goat Studios',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
            S.listItem()
              .title('Hero Section')
              .id('hero')
              .child(
                S.document()
                  .schemaType('hero')
                  .documentId('hero')
              ),
            S.divider(),
            S.documentTypeListItem('marquee').title('Marquee Items'),
            S.divider(),
            S.listItem()
              .title('About Section')
              .id('about')
              .child(
                S.document()
                  .schemaType('about')
                  .documentId('about')
              ),
            S.divider(),
            S.documentTypeListItem('service').title('Services'),
            S.documentTypeListItem('processStep').title('Process Steps'),
            S.documentTypeListItem('project').title('Projects'),
            S.divider(),
            S.listItem()
              .title('Testimonial')
              .id('testimonial')
              .child(
                S.document()
                  .schemaType('testimonial')
                  .documentId('testimonial')
              ),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
  basePath: '/studio',
})

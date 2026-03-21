import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schemaTypes } from './sanity/schema'

export default defineConfig({
  name: 'default',
  title: 'Mountain Goat Studios',
  projectId: 'bgh8a722',
  dataset: 'production',
  plugins: [
    deskTool({
      structure: async (S, context) => {
        const client = context.getClient({ apiVersion: '2023-01-01' })
        const counts = await client.fetch(`{
          "projects": count(*[_type == "project"]),
          "services": count(*[_type == "service"]),
          "testimonials": count(*[_type == "testimonial"])
        }`)

        return S.list()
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
            S.documentTypeListItem('service').title(`Services (${counts.services})`),
            S.documentTypeListItem('processStep').title('Process Steps'),
            S.documentTypeListItem('project').title(`Projects (${counts.projects})`),
            S.divider(),
            S.listItem()
              .title(`Testimonial (${counts.testimonials})`)
              .id('testimonial')
              .child(
                S.document()
                  .schemaType('testimonial')
                  .documentId('testimonial')
              ),
          ])
      },
    }),
  ],
  schema: { types: schemaTypes },
})

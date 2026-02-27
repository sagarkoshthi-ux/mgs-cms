import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'siteSettings', title: 'Site Settings', type: 'document',
  fields: [
    defineField({ name: 'site_title', title: 'Site Title', type: 'string' }),
    defineField({ name: 'site_tagline', title: 'Site Tagline', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'website_url', title: 'Website URL', type: 'url' }),
    defineField({ name: 'instagram_url', title: 'Instagram URL', type: 'url' }),
    defineField({ name: 'linkedin_url', title: 'LinkedIn URL', type: 'url' }),
    defineField({ name: 'behance_url', title: 'Behance URL', type: 'url' }),
  ],
})

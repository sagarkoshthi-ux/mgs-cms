import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'service', title: 'Service', type: 'document',
  fields: [
    defineField({ name: 'number', title: 'Number (e.g. 01)', type: 'string' }),
    defineField({ name: 'icon_svg', title: 'Icon SVG', type: 'file', options: { accept: '.svg' } }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: r => r.max(60) }),
    defineField({ name: 'description', title: 'Description', type: 'text', validation: r => r.max(300) }),
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'order', title: 'Order', type: 'number' }),
  ],
})

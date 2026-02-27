import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'marquee', title: 'Marquee Item', type: 'document',
  fields: [
    defineField({ name: 'text', title: 'Text', type: 'string', validation: r => r.max(40) }),
    defineField({ name: 'order', title: 'Order', type: 'number' }),
  ],
})

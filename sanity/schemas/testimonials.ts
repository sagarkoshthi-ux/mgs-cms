import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'testimonial', title: 'Testimonial', type: 'document',
  fields: [
    defineField({ name: 'quote', title: 'Quote', type: 'text', validation: r => r.max(400) }),
    defineField({ name: 'highlighted_words', title: 'Highlighted Words', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'role', title: 'Role / Company', type: 'string' }),
    defineField({ name: 'avatar_initial', title: 'Avatar Initial', type: 'string', validation: r => r.max(1) }),
    defineField({ name: 'background_word', title: 'Background Watermark Word', type: 'string' }),
  ],
})

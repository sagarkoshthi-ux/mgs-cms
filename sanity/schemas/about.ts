import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'about', title: 'About Section', type: 'document',
  fields: [
    defineField({ name: 'section_label', title: 'Section Label', type: 'string' }),
    defineField({ name: 'heading', title: 'Heading (use \\n for line breaks)', type: 'text' }),
    defineField({ name: 'heading_emphasis_words', title: 'Italic Words in Heading', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'sticky_visual_svg', title: 'Sticky Visual SVG', type: 'file', options: { accept: '.svg' } }),
    defineField({
      name: 'blocks', title: 'Content Blocks', type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'number', title: 'Label (e.g. Philosophy)', type: 'string' },
          { name: 'title', title: 'Title', type: 'string' },
          {
            name: 'body', title: 'Body', type: 'array',
            of: [{
              type: 'block', styles: [{ title: 'Normal', value: 'normal' }],
              lists: [], marks: { decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }], annotations: [] }
            }]
          },
        ]
      }]
    }),
  ],
})

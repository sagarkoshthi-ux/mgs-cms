import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'hero', title: 'Hero Section', type: 'document',
  fields: [
    defineField({ name: 'label', title: 'Label Text', type: 'string', validation: r => r.max(80) }),
    defineField({ name: 'title_line_1', title: 'Title Line 1', type: 'string', validation: r => r.max(30) }),
    defineField({ name: 'title_line_2', title: 'Title Line 2', type: 'string', validation: r => r.max(30) }),
    defineField({ name: 'title_line_3', title: 'Title Line 3', type: 'string', validation: r => r.max(30) }),
    defineField({ name: 'italic_words', title: 'Italic Words', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'description', title: 'Description', type: 'text', validation: r => r.max(200) }),
    defineField({ name: 'primary_cta_label', title: 'Primary CTA Label', type: 'string' }),
    defineField({ name: 'primary_cta_url', title: 'Primary CTA URL', type: 'string' }),
    defineField({ name: 'secondary_cta_label', title: 'Secondary CTA Label', type: 'string' }),
    defineField({ name: 'secondary_cta_url', title: 'Secondary CTA URL', type: 'string' }),
    defineField({
      name: 'stats', title: 'Stats', type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'number', title: 'Number', type: 'string' },
        { name: 'label', title: 'Label', type: 'string' },
      ]}],
    }),
    defineField({ name: 'background_mode', title: 'Background Mode', type: 'string', options: { list: ['sage', 'cream', 'ink'] } }),
    defineField({ name: 'topo_enabled', title: 'Enable Topo Animation', type: 'boolean', initialValue: true }),
    defineField({ name: 'mountain_svg', title: 'Mountain SVG', type: 'file', options: { accept: '.svg' } }),
  ],
})

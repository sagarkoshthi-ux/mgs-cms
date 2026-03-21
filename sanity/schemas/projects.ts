import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'project', title: 'Project', type: 'document',
  fields: [
    defineField({ name: 'project_name', title: 'Project Name', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'project_name' } }),
    defineField({
      name: 'cover_image', title: 'Cover Image', type: 'object',
      fields: [
        { name: 'image', title: 'Image', type: 'image', options: { accept: 'image/png,image/webp,image/jpeg,.svg' } },
        { name: 'alt_text', title: 'Alt Text', type: 'string' },
        { name: 'use_svg_background', title: 'Use SVG Background', type: 'boolean', initialValue: false },
        { name: 'bg_gradient', title: 'CSS Gradient Fallback', type: 'string' },
      ]
    }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    
    // Ordered as requested by user
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'featured', title: 'Featured (Large)', type: 'boolean', initialValue: false }),
    defineField({ name: 'grid_size', title: 'Grid Size', type: 'string', options: { list: ['normal', 'large'] } }),
    defineField({ name: 'order', title: 'Order', type: 'number' }),
    defineField({ name: 'case_study_url', title: 'Case Study URL', type: 'url' }), // Not required implicitly
    defineField({ name: 'htmlFile', title: 'HTML File', type: 'file', options: { accept: '.html' } }),
  ],
})

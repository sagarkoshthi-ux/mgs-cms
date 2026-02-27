import { defineField, defineType } from 'sanity'
export default defineType({
  name: 'processStep', title: 'Process Step', type: 'document',
  fields: [
    defineField({ name: 'step_number', title: 'Step Number (e.g. 01)', type: 'string' }),
    defineField({ name: 'label', title: 'Label (e.g. Stage One)', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: r => r.max(60) }),
    defineField({
      name: 'body', title: 'Body', type: 'array',
      of: [{
        type: 'block', styles: [{ title: 'Normal', value: 'normal' }],
        lists: [], marks: { decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }], annotations: [] }
      }]
    }),
    defineField({ name: 'deliverables', title: 'Deliverables', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'order', title: 'Order', type: 'number' }),
  ],
})

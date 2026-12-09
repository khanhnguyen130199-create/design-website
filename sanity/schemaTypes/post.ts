import { defineField, defineType } from 'sanity';

export const postType = defineType({
  name: 'post',
  title: 'Bài viết Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tiêu đề bài viết',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Đường dẫn (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Danh mục',
      type: 'string',
      options: {
        list: [
          { title: 'Công nghệ', value: 'tech' },
          { title: 'Chuyên môn', value: 'guide' },
          { title: 'MK Life', value: 'company' },
        ],
        layout: 'radio',
      },
      initialValue: 'tech',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'readTime',
      title: 'Thời gian đọc (phút)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Ngày xuất bản',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Mô tả ngắn (Excerpt)',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(260),
    }),
    defineField({
      name: 'mainImage',
      title: 'Ảnh bìa bài viết',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Mô tả ảnh (Alt text)',
        },
      ],
    }),
    defineField({
      name: 'body',
      title: 'Nội dung chi tiết',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt text',
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'mainImage',
    },
  },
});